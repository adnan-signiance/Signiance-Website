/**
 * Blog posts from WordPress, read over its public REST API. No login and no plugin:
 * only what WordPress already publishes is read, and nothing is ever written.
 *
 * WORDPRESS_URL turns it on (see .env.example). Runs on the server only.
 */
import { oncePerBuild } from "@/lib/cms/buildSnapshot";
import { cache } from "@/lib/cms/refresh";
import { CmsError } from "@/lib/cms/sanity";
import { buildPostDocuments, cleanSlug, decodeText } from "@/lib/cms/wpToPortable.mjs";
import type { PortableNode, RawPost } from "@/lib/content/posts";
import { postAliases } from "@/redirects/legacy";
import { imageHosts } from "@/lib/cms/wordpressHosts";

/** How long a published change can take to be picked up, in seconds. */
const REFRESH_SECONDS = 300;

// Small enough that WordPress answers in about a second and a batch fits Next's 2 MB cache limit.
const PER_PAGE = 20;

type WpPost = {
  id: number;
  slug: string;
  date_gmt: string;
  modified_gmt: string;
  title: { rendered: string };
  excerpt: { rendered: string };
  content: { rendered: string };
  author: number;
  featured_media: number;
  categories: number[];
  // From the All in One SEO plugin; absent if it is ever switched off. `meta_data` is what an editor
  // typed (empty if nothing), `head_json` is the same with the plugin's placeholders filled in.
  aioseo_meta_data?: SeoText | null;
  aioseo_head_json?: SeoText | null;
};
type SeoText = { title?: string | null; description?: string | null };
type WpTerm = { id: number; name: string; slug: string };
type WpMedia = {
  id: number;
  source_url: string;
  alt_text?: string;
  media_details?: { width?: number; height?: number };
};
type ConvertedNode = PortableNode & { _sanityAsset?: string; alt?: string };

export function wordpressUrl(): string | null {
  return process.env.WORDPRESS_URL?.replace(/\/+$/, "") || null;
}

async function read<T>(path: string): Promise<{ data: T; pages: number }> {
  const url = `${wordpressUrl()}/wp-json/wp/v2/${path}`;
  const res = await fetch(url, {
    next: { revalidate: REFRESH_SECONDS },
    signal: AbortSignal.timeout(30_000),
  });
  if (!res.ok) throw new CmsError(`WordPress answered ${res.status} for ${url}`);
  return { data: (await res.json()) as T, pages: Number(res.headers.get("x-wp-totalpages") ?? 1) };
}

/** Sends links between posts to their new address, and makes other links to the old site relative. */
function linkRewriter(site: string, slugs: Set<string>) {
  const host = new URL(site).hostname.replace(/^www\./, "");
  return (href: string): string => {
    const value = href.trim();
    if (value === "" || /^javascript:/i.test(value)) return "";
    let url: URL;
    try {
      url = new URL(value, site);
    } catch {
      return value;
    }
    if (url.hostname.replace(/^www\./, "") !== host || !/^https?:$/.test(url.protocol)) return value;
    // A picture or a file stays where WordPress serves it.
    if (url.pathname.startsWith("/wp-content/")) return url.toString();
    const slug = cleanSlug(url.pathname.replace(/^\/+|\/+$/g, ""));
    return slugs.has(slug) ? `/blog/${slug}${url.hash}` : `${url.pathname}${url.search}${url.hash}`;
  };
}

/**
 * The search title and description an editor wrote for a post. Text the plugin made up itself is left
 * out (it is only the post's opening words), so the page falls back to its own title and summary.
 */
export function seoText(wp: Pick<WpPost, "aioseo_meta_data" | "aioseo_head_json">) {
  const written = (field: keyof SeoText) =>
    wp.aioseo_meta_data?.[field]?.trim() ? decodeText(wp.aioseo_head_json?.[field] ?? "") : "";
  return {
    // "… - Signiance Technologies" goes: the site adds the brand itself. (Some are misspelled.)
    title: written("title").replace(/\s*[-|–—·]\s*Signiance(?:\s+Tech\w*)?$/i, "") || null,
    // A placeholder the plugin failed to fill in, with the real text straight after it.
    description: written("description").replace(/^#post_(?:excerpt|content|title)\s*/, "") || null,
  };
}

/** One WordPress post as the plain document parsePosts() reads. */
export function toRawPost(
  wp: WpPost,
  from: { site: string; slugs: Set<string>; authors: Map<number, string>; categories: Map<number, WpTerm>; media: Map<number, WpMedia> }
): RawPost {
  const media = from.media.get(wp.featured_media);
  const { docs } = buildPostDocuments(
    {
      ...wp,
      _embedded: {
        author: [{ name: from.authors.get(wp.author) ?? "" }],
        "wp:featuredmedia": media ? [media] : [],
        "wp:term": [wp.categories.flatMap((id) => from.categories.get(id) ?? []).map((t) => ({ ...t, taxonomy: "category" }))],
      },
    },
    { rewriteHref: linkRewriter(from.site, from.slugs) }
  );
  const post = docs.find((d) => d._type === "post") as unknown as {
    title: string;
    slug: { current: string };
    excerpt: string;
    publishedAt: string;
    categories: string[];
    coverImage?: ConvertedNode;
    body: ConvertedNode[];
  };
  const author = docs.find((d) => d._type === "author") as { name: string } | undefined;

  const seo = seoText(wp);

  const allowed = new Set(imageHosts(from.site));
  // With no featured image the converter lifts the opening picture out as the cover. WordPress does not
  // say how large that one is, and a cover needs its size, so it goes back to the top of the article.
  const nodes: ConvertedNode[] = !media && post.coverImage ? [post.coverImage, ...post.body] : post.body;
  const body = nodes.flatMap((node): PortableNode[] => {
    if (node._type !== "image") return [node];
    const { _sanityAsset, ...image } = node;
    const src = (_sanityAsset ?? "").replace(/^image@/, "");
    // next/image refuses a host that is not configured, which would take the whole page down.
    return URL.canParse(src) && allowed.has(new URL(src).hostname) ? [{ ...image, src } as PortableNode] : [];
  });

  return {
    _id: `wp-${wp.id}`,
    title: post.title,
    slug: post.slug.current,
    excerpt: post.excerpt || post.title,
    publishedAt: post.publishedAt,
    _updatedAt: `${wp.modified_gmt}Z`,
    categories: post.categories,
    seoTitle: seo.title,
    seoDescription: seo.description,
    author: author ? { name: author.name } : null,
    cover: media
      ? { src: media.source_url, alt: media.alt_text ?? "", width: media.media_details?.width, height: media.media_details?.height }
      : null,
    body,
  };
}

// Turning HTML into blocks is the slow part, so a post is converted again only after it is edited.
const converted = new Map<string, RawPost>();

async function loadPosts(): Promise<RawPost[]> {
  const site = wordpressUrl();
  if (!site) throw new CmsError("WORDPRESS_URL is not set");

  const fields = "id,slug,date_gmt,modified_gmt,title,excerpt,content,author,featured_media,categories,aioseo_meta_data.title,aioseo_meta_data.description,aioseo_head_json.title,aioseo_head_json.description";
  const query = (page: number) => `posts?per_page=${PER_PAGE}&page=${page}&orderby=date&order=desc&_fields=${fields}`;
  const first = await read<WpPost[]>(query(1));
  const all = [...first.data];
  // One page at a time: WordPress shares its server with this site.
  for (let page = 2; page <= first.pages; page++) all.push(...(await read<WpPost[]>(query(page))).data);

  // A post that is only a copy of another is left out; its address is redirected to the original.
  const copies = new Set(postAliases.map(([source]) => source.slice(1)));
  // A post published while the pages were being read can push another onto two of them.
  const posts = [...new Map(all.map((p) => [p.id, p])).values()].filter((p) => !copies.has(p.slug));
  if (posts.length === 0) throw new CmsError(`WordPress at ${site} returned no posts`);

  const { data: terms } = await read<WpTerm[]>("categories?per_page=100&_fields=id,name,slug");
  // Security plugins often close this list. A post without a byline is better than no blog.
  const authors = await read<{ id: number; name: string }[]>("users?per_page=100&_fields=id,name").then(
    (r) => r.data,
    () => []
  );

  const media = new Map<number, WpMedia>();
  const ids = [...new Set(posts.map((p) => p.featured_media).filter(Boolean))];
  for (let i = 0; i < ids.length; i += 50) {
    const include = ids.slice(i, i + 50).join(",");
    const { data } = await read<WpMedia[]>(`media?per_page=50&include=${include}&_fields=id,source_url,alt_text,media_details`);
    for (const m of data) media.set(m.id, m);
  }

  const from = {
    site,
    slugs: new Set(posts.map((p) => cleanSlug(p.slug))),
    authors: new Map(authors.map((a) => [a.id, decodeText(a.name)])),
    categories: new Map(terms.map((t) => [t.id, t])),
    media,
  };

  const live = new Set<string>();
  const result = posts.map((wp) => {
    const seo = seoText(wp);
    const key = [wp.id, wp.modified_gmt, seo.title, seo.description, media.get(wp.featured_media)?.source_url, wp.categories.map((c) => from.categories.get(c)?.name)].join("|");
    live.add(key);
    let post = converted.get(key);
    if (!post) converted.set(key, (post = toRawPost(wp, from)));
    return post;
  });
  for (const key of converted.keys()) if (!live.has(key)) converted.delete(key);

  // One unfinished post must not stop the other 290 from updating, so it is skipped and named in the log.
  return result.filter((p) => {
    const ready = Boolean(p.title && p.slug && p.body?.length);
    if (!ready) console.warn(`[cms] skipped the WordPress post "${p.title || p._id}": it has no ${p.title ? "text" : "title"}`);
    return ready;
  });
}

export const getWordPressPosts = cache(() => oncePerBuild("wordpress", loadPosts), 60_000);
