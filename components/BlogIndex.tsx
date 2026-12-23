import Link from "next/link";
import "../app/blog.css";
import BoardPage from "./board/BoardPage";
import { Action, BoardClose, BoardHero } from "./board/kit";
import Section from "./home/Section";
import { bookingPromise } from "@/lib/data";
import { AnswersArt } from "./iso/art";
import BlogCard from "./BlogCard";
import JsonLd from "./JsonLd";
import { breadcrumbSchema, jsonLdGraph, organizationSchema } from "@/lib/schema";
import type { BlogPost } from "@/lib/content/posts";
import Icon from "./Icon";
import { NavArrowLeft, NavArrowRight } from "iconoir-react";

const pagePath = (page: number) => (page === 1 ? "/blog" : `/blog/page/${page}`);

/** One page of the post listing: /blog is page 1, /blog/page/N is the rest. */
export default function BlogIndex({ posts, page, pages }: { posts: BlogPost[]; page: number; pages: number }) {
  return (
    <BoardPage>
      <JsonLd
        json={jsonLdGraph(
          organizationSchema(),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
          ])
        )}
      />

      <BoardHero
        title="Field notes from production"
        art={AnswersArt}
        tone="pine"
        meta={page === 1 ? undefined : `Page ${page}`}
        lead={<p>Writing from the engagements we run, not theory: AWS, DevOps and getting AI into production.</p>}
      >
        <Action href="/readiness">Check your AI readiness</Action>
        <Link href="/blog/feed.xml" className="hv-link hv-link--line">
          RSS feed
        </Link>
      </BoardHero>

      <Section board>
        <h2 className="sr-only">Posts</h2>
        <div className={page === 1 && posts.length > 4 ? "blog-grid blog-grid--lead" : "blog-grid"} data-count={Math.min(posts.length, 3)}>
          {posts.map((post, i) => (
            <BlogCard key={post.id} post={post} priority={page === 1 && i < 3} heading="h3" />
          ))}
        </div>

        {pages > 1 && (
          <nav className="blog-pager" aria-label="Blog pages">
            {page > 1 ? (
              <Link href={pagePath(page - 1)} rel="prev">
                <Icon as={NavArrowLeft} size={16} /> Newer posts
              </Link>
            ) : (
              <span className="blog-pager-spacer" />
            )}
            <span aria-current="page">
              Page {page} of {pages}
            </span>
            {page < pages ? (
              <Link href={pagePath(page + 1)} rel="next">
                Older posts <Icon as={NavArrowRight} size={16} />
              </Link>
            ) : (
              <span className="blog-pager-spacer" />
            )}
          </nav>
        )}
      </Section>

      <BoardClose title="Want outcomes like this for your workflow?" lead={`${bookingPromise} You leave with a scoped plan either way.`} />
    </BoardPage>
  );
}
