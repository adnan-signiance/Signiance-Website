import type { PostSummary } from "./postList";

/** Posts on a topic that contain every word typed; those with all the words in the title come first. */
export function findPosts(posts: PostSummary[], query: string, topic: string | null): PostSummary[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const inTitle: PostSummary[] = [];
  const elsewhere: PostSummary[] = [];

  for (const post of posts) {
    if (topic && !post.topics.includes(topic)) continue;
    const title = post.title.toLowerCase();
    const all = `${title} ${post.excerpt} ${post.topics.join(" ")}`.toLowerCase();
    if (words.every((w) => title.includes(w))) inTitle.push(post);
    else if (words.every((w) => all.includes(w))) elsewhere.push(post);
  }
  return [...inTitle, ...elsewhere];
}

/** The page numbers to show: the first, the last and those around the current one. null is a gap. */
export function pageNumbers(page: number, pages: number): (number | null)[] {
  const shown = [1, page - 1, page, page + 1, pages].filter((n, i, all) => n >= 1 && n <= pages && all.indexOf(n) === i);
  shown.sort((a, b) => a - b);
  return shown.flatMap((n, i) => {
    const missing = i === 0 ? 0 : n - shown[i - 1] - 1;
    return missing === 0 ? [n] : missing === 1 ? [n - 1, n] : [null, n];
  });
}
