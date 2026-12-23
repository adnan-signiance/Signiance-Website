import Image from "next/image";
import "../app/blog.css";
import BoardPage from "./board/BoardPage";
import { BoardClose, BoardHero, BoardSection } from "./board/kit";
import Section from "./home/Section";
import { bookingPromise } from "@/lib/data";
import BlogCard from "./BlogCard";
import ReadinessBand from "./ReadinessBand";
import PortableText from "./PortableText";
import JsonLd from "./JsonLd";
import { blogPostingSchema, breadcrumbSchema, jsonLdGraph, organizationSchema } from "@/lib/schema";
import { formatPostDate, type BlogPost } from "@/lib/content/posts";

export default function BlogPostView({ post, related }: { post: BlogPost; related: BlogPost[] }) {
  return (
    <BoardPage>
      <JsonLd
        json={jsonLdGraph(
          organizationSchema(),
          blogPostingSchema(post),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: post.title, path: `/blog/${post.slug}` },
          ])
        )}
      />

      <article>
        <BoardHero long title={post.title} meta={post.categories[0] ?? "Blog"}>
          <div className="post-meta">
            {post.author && <strong>{post.author.name}</strong>}
            <time dateTime={post.publishedAt}>{formatPostDate(post.publishedAt)}</time>
            <span>{post.readingMinutes} min read</span>
          </div>
        </BoardHero>

        <Section>
          <div className="post-body">
          {post.cover && (
            // Shown whole, at its own proportions: cover images here are banners with
            // the title set into them, and a crop would cut the lettering.
            <div className="post-cover" style={{ aspectRatio: `${post.cover.width} / ${post.cover.height}` }}>
              <Image
                src={post.cover.src}
                alt={post.cover.alt}
                fill
                priority
                sizes="(max-width: 1000px) 100vw, 960px"
              />
            </div>
          )}
          <PortableText value={post.body} />

          <footer className="post-footer">
            {post.author && (
              <div className="post-author">
                {post.author.image && <Image src={post.author.image} alt="" width={44} height={44} />}
                <div>
                  <div className="post-author-name">{post.author.name}</div>
                  {post.author.role && <div className="post-author-role">{post.author.role}</div>}
                </div>
              </div>
            )}
            {post.categories.length > 0 && (
              <ul className="post-tags" aria-label="Topics" style={{ listStyle: "none", margin: 0, padding: 0 }}>
                {post.categories.map((c) => (
                  <li key={c} className="post-tag">
                    {c}
                  </li>
                ))}
              </ul>
            )}
          </footer>
          </div>
        </Section>
      </article>

      {related.length > 0 && (
        <BoardSection id="more-notes" title="More field notes">
          <div className="blog-grid" data-count={Math.min(related.length, 3)}>
            {related.map((p) => (
              <BlogCard key={p.id} post={p} heading="h3" />
            ))}
          </div>
        </BoardSection>
      )}

      <ReadinessBand />
      <BoardClose title="Want outcomes like this for your workflow?" lead={`${bookingPromise} You leave with a scoped plan either way.`} />
    </BoardPage>
  );
}
