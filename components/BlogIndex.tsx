import Link from "next/link";
import BoardPage from "./board/BoardPage";
import "../app/blog-list.css";
import { BoardClose, BoardHero } from "./board/kit";
import Section from "./home/Section";
import { bookingPromise } from "@/lib/data";
import { AnswersArt } from "./iso/art";
import BlogFinder from "./BlogFinder";
import BlogRow from "./BlogRow";
import JsonLd from "./JsonLd";
import { breadcrumbSchema, jsonLdGraph, organizationSchema } from "@/lib/schema";
import { pageNumbers } from "@/lib/content/findPosts";
import { summarise, topTopics } from "@/lib/content/postList";
import { pageCount, pageOf, type BlogPost } from "@/lib/content/posts";
import Icon from "./Icon";
import { NavArrowLeft, NavArrowRight } from "iconoir-react";

const pagePath = (page: number) => (page === 1 ? "/blog" : `/blog/page/${page}`);

/** One page of the post listing: /blog is page 1, /blog/page/N is the rest. */
export default function BlogIndex({ posts: all, page }: { posts: BlogPost[]; page: number }) {
  const pages = pageCount(all);
  const posts = pageOf(all, page).map(summarise);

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
        className="bl-hero"
        art={AnswersArt}
        tone="pine"
        meta={page === 1 ? undefined : `Page ${page}`}
        lead={<p>Writing from the engagements we run, not theory: AWS, DevOps and getting AI into production.</p>}
      >
        <Link href="/blog/feed.xml" className="hv-link hv-link--line">
          RSS feed
        </Link>
      </BoardHero>

      <Section board className="bl-posts">
        <h2 className="sr-only">Posts</h2>
        <BlogFinder topics={topTopics(all.map(summarise))} total={all.length}>
          <div className="bl-list">
            {posts.map((post, i) => (
              <BlogRow key={post.slug} post={post} lead={page === 1 && i === 0} priority={i < 2} />
            ))}
          </div>

          {pages > 1 && (
            <nav className="bl-pager" aria-label="Blog pages">
              {page > 1 && (
                <Link href={pagePath(page - 1)} rel="prev" aria-label="Newer posts">
                  <Icon as={NavArrowLeft} size={20} />
                </Link>
              )}
              {pageNumbers(page, pages).map((n, i) =>
                n === null ? (
                  <span key={`gap-${i}`} aria-hidden="true">
                    …
                  </span>
                ) : (
                  <Link key={n} href={pagePath(n)} aria-label={`Page ${n}`} aria-current={n === page ? "page" : undefined}>
                    {n}
                  </Link>
                )
              )}
              {page < pages && (
                <Link href={pagePath(page + 1)} rel="next" aria-label="Older posts">
                  <Icon as={NavArrowRight} size={20} />
                </Link>
              )}
            </nav>
          )}
        </BlogFinder>
      </Section>

      <BoardClose title="Want outcomes like this for your workflow?" lead={`${bookingPromise} You leave with a scoped plan either way.`} />
    </BoardPage>
  );
}
