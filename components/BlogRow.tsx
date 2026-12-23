import Image from "next/image";
import Link from "next/link";
import type { PostSummary } from "@/lib/content/postList";

/**
 * One post in the blog list, as a row: the cover, the words, then the facts. `lead` is the newest post, set
 * large. `topic` is the one being filtered by, shown in place of the post's first.
 */
export default function BlogRow({
  post,
  lead = false,
  priority = false,
  topic = post.topics[0],
}: {
  post: PostSummary;
  lead?: boolean;
  priority?: boolean;
  topic?: string;
}) {
  return (
    <article className={lead ? "bl-row bl-row--lead" : "bl-row"}>
      <div className="bl-cover">
        {/* Decorative: the title beside it already says what the post is about. */}
        {post.cover && (
          <Image
            src={post.cover}
            alt=""
            fill
            priority={priority}
            sizes={lead ? "(max-width: 899px) 100vw, 700px" : "(max-width: 639px) 100vw, 320px"}
          />
        )}
      </div>
      <div className="bl-text">
        <h3 className="bl-title">
          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
        </h3>
        <p className="bl-excerpt">{post.excerpt}</p>
      </div>
      <div className="bl-facts">
        {topic && <span className="bl-topic">{topic}</span>}
        <time dateTime={post.publishedAt}>{post.date}</time>
        <span>{post.minutes} min read</span>
      </div>
    </article>
  );
}
