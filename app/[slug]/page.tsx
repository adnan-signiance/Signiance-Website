import { notFound, permanentRedirect } from "next/navigation";
import { getPosts } from "@/lib/content/posts";

/**
 * WordPress gives a post the address /<slug>; here it lives at /blog/<slug>. This forwards the old
 * form, which is what WordPress itself puts in emails and shares, for posts published after the
 * list in redirects/wordpress-posts.json was made. Anything else is the normal 404.
 */
export const dynamic = "force-dynamic";

function plain(raw: string): string {
  try {
    return decodeURIComponent(raw).toLowerCase().replace(/[\u2010-\u2015\u2212]/g, "-");
  } catch {
    return raw.toLowerCase();
  }
}

export default async function OldPostAddress({ params }: { params: Promise<{ slug: string }> }) {
  const slug = plain((await params).slug);
  if (!(await getPosts()).some((p) => p.slug === slug)) notFound();
  permanentRedirect(`/blog/${slug}`);
}
