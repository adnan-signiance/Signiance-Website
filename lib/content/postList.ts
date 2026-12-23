import { formatPostDate, type BlogPost } from "./posts";

/** What a listing shows of a post: everything but the article itself, so the search can load all of them. */
export type PostSummary = {
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  date: string;
  minutes: number;
  topics: string[];
  cover: string | null;
};

export type Topic = { name: string; count: number };

// The category is misspelt in WordPress. Renaming it there makes this line unnecessary.
const SPELLING: Record<string, string> = { "Artifical Intelligence": "Artificial Intelligence" };
const HIDDEN = new Set(["Uncategorized"]);

export function summarise(post: BlogPost): PostSummary {
  return {
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    publishedAt: post.publishedAt,
    date: formatPostDate(post.publishedAt),
    minutes: post.readingMinutes,
    topics: post.categories.filter((c) => !HIDDEN.has(c)).map((c) => SPELLING[c] ?? c),
    cover: post.cover?.src ?? null,
  };
}

/** The subjects written about most, for the filter. */
export function topTopics(posts: PostSummary[], limit = 7): Topic[] {
  const counts = new Map<string, number>();
  for (const post of posts) for (const name of new Set(post.topics)) counts.set(name, (counts.get(name) ?? 0) + 1);
  return [...counts]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name))
    .slice(0, limit);
}
