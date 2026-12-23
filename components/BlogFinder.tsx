"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Search, Xmark } from "iconoir-react";
import { findPosts } from "@/lib/content/findPosts";
import type { PostSummary, Topic } from "@/lib/content/postList";
import BlogRow from "./BlogRow";
import Icon from "./Icon";

const STEP = 12;

/**
 * Search and topics over every post. The page's own list (children) stays until something is asked for,
 * and the posts are only downloaded then. The choice is kept in the address, so it survives going back.
 */
export default function BlogFinder({ topics, total, children }: { topics: Topic[]; total: number; children: ReactNode }) {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState<string | null>(null);
  const [shown, setShown] = useState(STEP);
  const [posts, setPosts] = useState<PostSummary[] | null>(null);
  const [failed, setFailed] = useState(false);
  const loading = useRef(false);
  const input = useRef<HTMLInputElement>(null);
  const active = query.trim() !== "" || topic !== null;

  const load = () => {
    if (posts || loading.current) return;
    loading.current = true;
    setFailed(false);
    fetch("/blog/posts.json")
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then(setPosts)
      .catch(() => setFailed(true))
      .finally(() => {
        loading.current = false;
      });
  };

  const show = (nextQuery: string, nextTopic: string | null) => {
    setQuery(nextQuery);
    setTopic(nextTopic);
    setShown(STEP);
    if (nextQuery.trim() || nextTopic) load();
  };

  const ask = (nextQuery: string, nextTopic: string | null) => {
    show(nextQuery, nextTopic);
    const params = new URLSearchParams();
    if (nextTopic) params.set("topic", nextTopic);
    if (nextQuery.trim()) params.set("q", nextQuery.trim());
    const search = params.toString();
    window.history.replaceState(null, "", window.location.pathname + (search ? `?${search}` : ""));
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("q") ?? "";
    const named = params.get("topic");
    const known = topics.some((t) => t.name === named) ? named : null;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the address is only known in the browser
    if (q || known) show(q, known);
    // Read once, on arrival. The address is left alone: rewriting it before the router has started breaks Back.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const found = useMemo(() => (posts && active ? findPosts(posts, query, topic) : []), [posts, active, query, topic]);
  const about = [topic && `in ${topic}`, query.trim() && `for “${query.trim()}”`].filter(Boolean).join(" ");
  const status = !active
    ? ""
    : failed
      ? "The posts could not be loaded."
      : !posts
        ? "Looking through the posts…"
        : found.length === 0
          ? `No posts ${about}`
          : `${found.length} ${found.length === 1 ? "post" : "posts"} ${about}`;

  return (
    <>
      <div className="bl-finder">
        <form className="bl-search" role="search" onSubmit={(e) => e.preventDefault()}>
          <Icon as={Search} size={20} />
          <input
            ref={input}
            type="text"
            inputMode="search"
            enterKeyHint="search"
            autoComplete="off"
            aria-label="Search the blog"
            placeholder={`Search ${total} posts`}
            value={query}
            onFocus={load}
            onChange={(e) => ask(e.target.value, topic)}
          />
          {query && (
            <button
              type="button"
              aria-label="Clear the search"
              onClick={() => {
                ask("", topic);
                input.current?.focus();
              }}
            >
              <Icon as={Xmark} size={20} />
            </button>
          )}
        </form>
        <div className="bl-topics" role="group" aria-label="Topics">
          <button type="button" aria-pressed={topic === null} onClick={() => ask(query, null)}>
            All
          </button>
          {topics.map((t) => (
            <button key={t.name} type="button" aria-pressed={topic === t.name} onClick={() => ask(query, topic === t.name ? null : t.name)}>
              {t.name} <span>{t.count}</span>
            </button>
          ))}
        </div>
      </div>

      <div className={active ? "bl-status" : "sr-only"} role="status">
        {status}
      </div>

      {!active && children}
      {active && failed && (
        <button type="button" className="btn-hero-primary hv-press bl-more" onClick={load}>
          Try again
        </button>
      )}
      {active && posts && found.length === 0 && (
        <button type="button" className="btn-hero-primary hv-press bl-more" onClick={() => ask("", null)}>
          Show all posts
        </button>
      )}
      {active && found.length > 0 && (
        <>
          <div className="bl-list">
            {found.slice(0, shown).map((post) => (
              <BlogRow key={post.slug} post={post} topic={topic ?? undefined} />
            ))}
          </div>
          {found.length > shown && (
            <button type="button" className="btn-hero-primary hv-press bl-more" onClick={() => setShown(shown + STEP)}>
              Show more posts
            </button>
          )}
        </>
      )}
    </>
  );
}
