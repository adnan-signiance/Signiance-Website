import { summarise } from "@/lib/content/postList";
import { getPosts } from "@/lib/content/posts";

// Every post without its article: what the search on /blog looks through. Refreshed with the posts.
export const dynamic = "force-static";
export const revalidate = 300;

export async function GET() {
  return Response.json((await getPosts()).map(summarise), { headers: { "X-Robots-Tag": "noindex" } });
}
