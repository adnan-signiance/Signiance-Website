import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cache } from "@/lib/cms/refresh";

const text = "A first paragraph that is comfortably long enough to be used as the summary of this post on the blog list.";

const wpPost = (id: number, overrides: Record<string, unknown> = {}) => ({
  id,
  slug: `post-${id}`,
  date_gmt: "2026-12-18T06:00:00",
  modified_gmt: "2026-12-18T07:00:00",
  title: { rendered: `Fish &amp; chips ${id}` },
  excerpt: { rendered: "" },
  content: { rendered: `<p>${text}</p>` },
  author: 8,
  featured_media: 50,
  categories: [85, 1],
  ...overrides,
});

function wordpress(posts: unknown[], { usersClosed = false } = {}) {
  const pages = Math.max(1, Math.ceil(posts.length / 20));
  return vi.fn(async (input: string) => {
    const url = new URL(input);
    const answer = (body: unknown, status = 200) =>
      new Response(JSON.stringify(body), { status, headers: { "x-wp-totalpages": String(pages) } });
    if (url.pathname.endsWith("/posts")) {
      const page = Number(url.searchParams.get("page"));
      return answer(posts.slice((page - 1) * 20, page * 20));
    }
    if (url.pathname.endsWith("/categories")) return answer([{ id: 85, name: "AWS", slug: "aws" }, { id: 1, name: "Uncategorized", slug: "uncategorized" }]);
    if (url.pathname.endsWith("/users")) return usersClosed ? answer({}, 401) : answer([{ id: 8, name: "Asha" }]);
    return answer([{ id: 50, source_url: "https://wp.test/wp-content/uploads/a.jpg", alt_text: "Cover", media_details: { width: 1920, height: 1080 } }]);
  });
}

async function load(fetchMock: ReturnType<typeof wordpress>) {
  vi.stubGlobal("fetch", fetchMock);
  return import("@/lib/content/posts");
}

describe("blog posts from WordPress", () => {
  beforeEach(() => {
    vi.resetModules();
    vi.stubEnv("WORDPRESS_URL", "https://wp.test/");
    vi.stubEnv("SANITY_PROJECT_ID", "");
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  it("maps a post, its author, topics and cover", async () => {
    const { getPosts } = await load(wordpress([wpPost(1)]));
    expect((await getPosts())[0]).toMatchObject({
      slug: "post-1",
      title: "Fish & chips 1",
      excerpt: text,
      publishedAt: "2026-12-18T06:00:00Z",
      updatedAt: "2026-12-18T07:00:00Z",
      author: { name: "Asha" },
      categories: ["AWS"],
      cover: { src: "https://wp.test/wp-content/uploads/a.jpg", alt: "Cover", width: 1920, height: 1080 },
    });
  });

  it("reads every page of posts", async () => {
    const { getPosts } = await load(wordpress(Array.from({ length: 120 }, (_, i) => wpPost(i + 1))));
    expect(await getPosts()).toHaveLength(120);
  });

  it("points links between posts at their new address, and leaves files and other sites alone", async () => {
    const content = `<p><a href="https://wp.test/post-2/">a</a> <a href="https://wp.test/about/">b</a> <a href="https://wp.test/wp-content/uploads/x.pdf">c</a> <a href="https://other.test/post-2/">d</a></p>`;
    const { getPost } = await load(wordpress([wpPost(1, { content: { rendered: content } }), wpPost(2)]));
    const block = (await getPost("post-1"))!.body[0] as { markDefs: { href: string }[] };
    expect(block.markDefs.map((d) => d.href)).toEqual([
      "/blog/post-2",
      "/about/",
      "https://wp.test/wp-content/uploads/x.pdf",
      "https://other.test/post-2/",
    ]);
  });

  it("keeps pictures from known hosts and leaves out the rest, which would break the page", async () => {
    const content = `<p>${text}</p><img src="https://wp.test/wp-content/uploads/b.png"><img src="https://cdn.outrank.so/c.jpg"><img src="https://lh7-us.googleusercontent.com/d">`;
    const { getPosts } = await load(wordpress([wpPost(1, { content: { rendered: content } })]));
    const images = (await getPosts())[0].body.filter((n) => n._type === "image") as { src: string }[];
    expect(images.map((i) => i.src)).toEqual(["https://wp.test/wp-content/uploads/b.png", "https://cdn.outrank.so/c.jpg"]);
  });

  it("uses the search title and description an editor wrote, without the old brand ending", async () => {
    const typed = { title: "Fast &amp; safe #separator_sa", description: "Typed." };
    const seo = (title: string, description: string) => ({ aioseo_meta_data: typed, aioseo_head_json: { title, description } });
    const { getPosts } = await load(
      wordpress([
        wpPost(1, seo("Fast &amp; safe - Signiance Technologies", "Typed.")),
        wpPost(2, seo("Fast | Signiance Technoloiges", "#post_excerptLevel up.")),
        wpPost(3, seo("Working with Signiance", "Typed.")),
      ])
    );
    const posts = await getPosts();
    expect(posts.map((p) => p.seoTitle)).toEqual(["Fast & safe", "Fast", "Working with Signiance"]);
    expect(posts[1].seoDescription).toBe("Level up.");
    expect(posts[0].title).toBe("Fish & chips 1");
  });

  it("ignores search text the plugin made up, and works without the plugin", async () => {
    const auto = { aioseo_meta_data: { title: null, description: "" }, aioseo_head_json: { title: "Auto - Signiance", description: "Auto" } };
    const { getPosts } = await load(wordpress([wpPost(1, auto), wpPost(2)]));
    for (const p of await getPosts()) expect([p.seoTitle, p.seoDescription]).toEqual([null, null]);
  });

  it("keeps the opening picture of a post that has no featured image", async () => {
    const content = `<img src="https://wp.test/wp-content/uploads/b.png"><p>${text}</p>`;
    const { getPosts } = await load(wordpress([wpPost(1, { featured_media: 0, content: { rendered: content } })]));
    const [post] = await getPosts();
    expect(post.cover).toBeNull();
    expect(post.body[0]).toMatchObject({ _type: "image", src: "https://wp.test/wp-content/uploads/b.png" });
  });

  it("skips one empty post instead of losing the blog, and says which", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const { getPosts } = await load(wordpress([wpPost(1, { content: { rendered: "" } }), wpPost(2)]));
    expect((await getPosts()).map((p) => p.slug)).toEqual(["post-2"]);
    expect(warn.mock.calls[0][0]).toContain("Fish & chips 1");
  });

  it("still works when WordPress hides its authors", async () => {
    const { getPosts } = await load(wordpress([wpPost(1)], { usersClosed: true }));
    expect((await getPosts())[0].author).toBeNull();
  });

  it("fails a build that cannot read WordPress, rather than publishing an empty blog", async () => {
    const { getPosts } = await load(vi.fn(async () => new Response("", { status: 503 })) as never);
    await expect(getPosts()).rejects.toThrow("503");
  });
});

describe("cache", () => {
  it("shares a result, refreshes it when it is old, and keeps the last good one if that fails", async () => {
    vi.useFakeTimers();
    vi.spyOn(console, "error").mockImplementation(() => {});
    const source = vi.fn<() => Promise<number>>().mockResolvedValueOnce(1).mockRejectedValueOnce(new Error("down")).mockResolvedValue(3);
    const read = cache(source, 1000);
    expect(await Promise.all([read(), read()])).toEqual([1, 1]);
    expect(source).toHaveBeenCalledTimes(1);
    vi.advanceTimersByTime(1001);
    expect(await read()).toBe(1);
    vi.advanceTimersByTime(1001);
    expect(await read()).toBe(3);
    vi.useRealTimers();
  });
});
