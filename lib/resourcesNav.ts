/**
 * The Resources menu. `soon` marks a page that isn't built yet: the link is there and shows the "not found"
 * page until it is. When you build one, remove its `soon` and add the page to app/sitemap.ts.
 * tests/links.test.ts fails if a mark is missing or left behind.
 */
export type ResourceLink = { label: string; href: string; blurb: string; soon?: true };

export const RESOURCES: { id: string; head: string; items: ResourceLink[] }[] = [
  {
    id: "learn",
    head: "Learn",
    items: [
      { label: "Blogs", href: "/blog", blurb: "Notes from shipping AI" },
      { label: "Webinars", href: "/webinars", blurb: "Talks and live sessions", soon: true },
    ],
  },
  {
    id: "evaluate",
    head: "Evaluate",
    items: [
      { label: "Playbooks", href: "/playbooks", blurb: "Step-by-step guides", soon: true },
      { label: "Case studies", href: "/case-studies", blurb: "What we built and what changed" },
      { label: "Assessments", href: "/readiness", blurb: "Is your workflow ready for AI?" },
      { label: "Use cases", href: "/use-cases", blurb: "Where AI helps", soon: true },
    ],
  },
  {
    id: "connect",
    head: "Connect",
    items: [{ label: "Newsroom", href: "/newsroom", blurb: "News from Signiance", soon: true }],
  },
];
