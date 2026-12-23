import { describe, expect, it } from "vitest";
import { findPosts, pageNumbers } from "@/lib/content/findPosts";
import { summarise, topTopics, type PostSummary } from "@/lib/content/postList";
import type { BlogPost } from "@/lib/content/posts";

const post = (slug: string, title: string, excerpt: string, topics: string[]): PostSummary => ({
  slug,
  title,
  excerpt,
  topics,
  publishedAt: "2026-12-01T00:00:00Z",
  date: "1 Dec 2026",
  minutes: 5,
  cover: null,
});

const posts = [
  post("a", "Cutting cloud cost", "How Bedrock pricing works", ["AWS"]),
  post("b", "Choosing a Bedrock model", "Pricing and speed", ["AWS", "DevOps"]),
  post("c", "Terraform basics", "State files", ["DevOps"]),
];
const slugs = (found: PostSummary[]) => found.map((p) => p.slug);

describe("findPosts", () => {
  it("puts posts with the words in the title first, whatever the case", () => {
    expect(slugs(findPosts(posts, "BEDROCK", null))).toEqual(["b", "a"]);
  });
  it("needs every word, and respects the topic", () => {
    expect(slugs(findPosts(posts, "bedrock speed", null))).toEqual(["b"]);
    expect(slugs(findPosts(posts, "bedrock", "DevOps"))).toEqual(["b"]);
    expect(slugs(findPosts(posts, "  ", "DevOps"))).toEqual(["b", "c"]);
    expect(findPosts(posts, "kubernetes", null)).toEqual([]);
  });
});

describe("pageNumbers", () => {
  it("shows the ends and the neighbours, with gaps only where pages are missing", () => {
    expect(pageNumbers(1, 25)).toEqual([1, 2, null, 25]);
    expect(pageNumbers(4, 25)).toEqual([1, 2, 3, 4, 5, null, 25]);
    expect(pageNumbers(12, 25)).toEqual([1, null, 11, 12, 13, null, 25]);
    expect(pageNumbers(25, 25)).toEqual([1, null, 24, 25]);
    expect(pageNumbers(2, 3)).toEqual([1, 2, 3]);
  });
});

describe("post list", () => {
  it("leaves the article out, hides Uncategorized and spells the topic correctly", () => {
    const full = { slug: "a", title: "A", excerpt: "E", publishedAt: "2026-12-01T00:00:00Z", readingMinutes: 3, categories: ["Uncategorized", "Artifical Intelligence"], cover: null, body: [{ _type: "block" }] } as unknown as BlogPost;
    const listed = summarise(full);
    expect(listed.topics).toEqual(["Artificial Intelligence"]);
    expect(listed).not.toHaveProperty("body");
  });
  it("counts the most used topics", () => {
    expect(topTopics(posts, 1)).toEqual([{ name: "AWS", count: 2 }]);
  });
});
