"use client";

import Image from "next/image";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { brand, caseStudyEntries, services } from "@/lib/data";
import "../app/header.css";
import { hasCasePhoto } from "@/lib/caseMedia";
import { RESOURCES } from "@/lib/resourcesNav";
import { SOLUTIONS } from "@/lib/solutionsNav";
import Icon from "./Icon";
import { TestArt } from "./iso/art";
import { NavArrowDown, NavArrowRight } from "iconoir-react";

type MenuName = "services" | "solutions" | "resources";

/** The two case studies shown in the Resources menu. */
const RECENT = caseStudyEntries.filter((c) => hasCasePhoto(c.image)).slice(0, 2);

/** One line under each practice in the Services menu, so the list reads without the side card. */
const SERVICE_BLURB: Record<string, string> = {
  s2: "Agents that act in your systems, with guardrails",
  s3: "Answers from your own data, with a source for each",
  s4: "A working version on your real data in weeks",
  s5: "Assistants inside the tools your team already uses",
  s1: "The cloud and pipelines that keep AI running",
  s6: "We try to break your AI, then close the gaps",
};

/** The result each practice is shown with: its first case study that has a headline figure. */
function resultFor(practice: string) {
  const c = caseStudyEntries.find((e) => e.category === practice && e.statValue && e.statLabel);
  return c ? { value: c.statValue as string, label: c.statLabel as string, title: c.title, href: `/case-studies/${c.slug}` } : null;
}

const ArrowIcon = () => (
  <Icon as={NavArrowRight} size={14} className="site-panel-arrow" />
);

const Chevron = ({ open }: { open: boolean }) => (
  <Icon as={NavArrowDown} size={12} className={`site-chevron${open ? " is-open" : ""}`} />
);

/** The mark and the wordmark, shown whole at every scroll position. */
function Logo() {
  return (
    <Link href="/" className="site-logo" aria-label={brand}>
      <span className="site-logo-clip">
        {/* One for each palette; palette-signiance.css shows the right one. The size is the source file's
            own, and the stylesheet sets the rendered size. */}
        <Image src="/media/logo_2_blue.svg" alt="" width={538} height={125} priority className="site-logo-img logo-blue" />
        <Image src="/media/logo-pine.svg" alt="" width={538} height={125} loading="eager" className="site-logo-img logo-green" />
      </span>
    </Link>
  );
}

export default function Header() {
  const pathname = usePathname();
  const isServicesPage = pathname.startsWith("/services");
  const isResourcesPage =
    pathname.startsWith("/careers") || RESOURCES.some((g) => g.items.some((r) => pathname.startsWith(r.href)));
  const isSolutionsPage =
    pathname.startsWith("/industries") ||
    pathname.startsWith("/solutions") ||
    pathname.startsWith("/aws-quick") ||
    pathname.startsWith("/aws-kiro-credits-program");
  const isHowWeWorkPage = pathname.startsWith("/how-we-work");
  const isAboutPage = pathname.startsWith("/about");

  const [scrolled, setScrolled] = useState(false);
  const [tone, setTone] = useState<"light" | "navy">("light");
  const [activeMenu, setActiveMenu] = useState<MenuName | null>(null);
  // The menu whose content is mounted: it follows the open one at once and lets go shortly after the
  // panel has faded, so a closed menu leaves no hidden text on the page.
  const [rendered, setRendered] = useState<MenuName | null>(null);
  const [activeService, setActiveService] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileSolutionsOpen, setMobileSolutionsOpen] = useState(false);
  const [mobileResourcesOpen, setMobileResourcesOpen] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const servicesTriggerRef = useRef<HTMLSpanElement>(null);
  const solutionsTriggerRef = useRef<HTMLSpanElement>(null);
  const resourcesTriggerRef = useRef<HTMLSpanElement>(null);
  const panelRefs = useRef<Record<MenuName, HTMLDivElement | null>>({ services: null, solutions: null, resources: null });
  const closeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  // Scroll behaviour, one pass per frame: the bar stays where it is, turns solid once the page
  // moves, folds its wordmark to the mark, and takes the tone of the section behind it.
  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const bar = headerRef.current;
      const h = bar ? bar.offsetHeight : 70;

      // With the campaign bar above it, the nav only counts as floating once it reaches the top.
      setScrolled(y > 16 && (!bar || bar.getBoundingClientRect().top < 1));

      let next: "light" | "navy" = "light";
      document.querySelectorAll<HTMLElement>("[data-nav-tone]").forEach((el) => {
        const b = el.getBoundingClientRect();
        if (b.top <= h / 2 && b.bottom > h / 2) next = el.dataset.navTone === "navy" ? "navy" : "light";
      });
      setTone(next);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  useEffect(() => {
    if (activeMenu) return;
    const t = setTimeout(() => setRendered(null), 320);
    return () => clearTimeout(t);
  }, [activeMenu]);

  useEffect(() => {
    if (!activeMenu) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveMenu(null);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [activeMenu]);

  // Close the sheet on navigation (React's documented "reset state when a prop changes" pattern).
  const [lastPathname, setLastPathname] = useState(pathname);
  if (lastPathname !== pathname) {
    setLastPathname(pathname);
    setMobileOpen(false);
    setMobileServicesOpen(false);
    setMobileSolutionsOpen(false);
    setMobileResourcesOpen(false);
    setActiveMenu(null);
  }

  // Back above the breakpoint the sheet must not stay mounted but hidden.
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 1080) {
        setMobileOpen(false);
        setMobileServicesOpen(false);
        setMobileSolutionsOpen(false);
        setMobileResourcesOpen(false);
      }
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const openMenu = (name: MenuName) => {
    clearTimeout(closeTimer.current);
    setRendered(name);
    setActiveMenu(name);
  };

  const scheduleClose = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setActiveMenu(null), 220);
  };

  const keepOpen = () => clearTimeout(closeTimer.current);

  const toggleMenu = (name: MenuName) => {
    if (activeMenu === name) setActiveMenu(null);
    else openMenu(name);
  };

  const focusFirstIn = (name: MenuName) => {
    // The panel is visibility:hidden while closed and cannot take focus until it is shown.
    requestAnimationFrame(() => panelRefs.current[name]?.querySelector<HTMLAnchorElement>("a")?.focus());
  };

  /** Disclosure pattern for the triggers: Escape closes, Arrow Down opens and moves in. */
  const onTriggerKeyDown = (event: React.KeyboardEvent, name: MenuName) => {
    if (event.key === "Escape") {
      setActiveMenu(null);
      return;
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      openMenu(name);
      focusFirstIn(name);
    }
  };

  /** Inside a panel: arrows move between its links, Home and End jump, Escape returns to the trigger. */
  const onPanelKeyDown = (event: React.KeyboardEvent, name: MenuName) => {
    if (event.key === "Escape") {
      setActiveMenu(null);
      const triggers = { services: servicesTriggerRef, solutions: solutionsTriggerRef, resources: resourcesTriggerRef };
      triggers[name].current?.querySelector<HTMLElement>("button, a")?.focus();
      return;
    }
    const links = Array.from(panelRefs.current[name]?.querySelectorAll<HTMLAnchorElement>("a") ?? []);
    const at = links.indexOf(document.activeElement as HTMLAnchorElement);
    if (at === -1) return;
    const move = (to: number) => {
      event.preventDefault();
      links[(to + links.length) % links.length]?.focus();
    };
    if (event.key === "ArrowDown") move(at + 1);
    else if (event.key === "ArrowUp") move(at - 1);
    else if (event.key === "Home") move(0);
    else if (event.key === "End") move(links.length - 1);
  };

  /** Closes once focus leaves the header entirely, so tabbing past it tidies up. */
  const onHeaderBlur = (event: React.FocusEvent) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setActiveMenu(null);
  };

  // The sheet covers the page, so focus moves into it, stays inside it, and returns to the toggle on
  // close (WCAG 2.1.2, 2.4.3); the page behind it does not scroll.
  useEffect(() => {
    if (!mobileOpen) return;
    const sheet = sheetRef.current;
    if (!sheet) return;

    const focusable = () =>
      Array.from(sheet.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")).filter((el) => el.offsetParent !== null);

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.body.dataset.sheetOpen = "true";
    (sheet.querySelector<HTMLElement>(".site-sheet-link") ?? focusable()[0])?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        setMobileServicesOpen(false);
        setMobileSolutionsOpen(false);
        setMobileResourcesOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (event.key !== "Tab") return;
      const items = focusable();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previous;
      delete document.body.dataset.sheetOpen;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const current = services[activeService] ?? services[0];
  const result = resultFor(current.short);

  const cta = (className: string) => (
    <Link href={pathname === "/" ? "/#contact" : "/contact#book"} className={`btn-primary ${className}`}>
      <span className="btn-primary-arrow-in">
        <Icon as={NavArrowRight} size={14} />
      </span>
      <span className="btn-primary-label">Book a scoping call</span>
      <span className="btn-primary-arrow-out">
        <Icon as={NavArrowRight} size={14} />
      </span>
    </Link>
  );

  return (
    <header
      ref={headerRef}
      className="site-header"
      data-scrolled={scrolled}
      data-tone={tone}
      onBlur={onHeaderBlur}
    >
      <div className="site-bar">
        <div className="site-bar-left">
          <Logo />

          <nav className="site-links" aria-label="Primary">
            <span
              ref={servicesTriggerRef}
              className="site-item"
              onMouseEnter={() => openMenu("services")}
              onMouseLeave={scheduleClose}
            >
              <Link
                href="/services"
                className={`site-link${isServicesPage ? " is-current" : ""}`}
                aria-current={isServicesPage ? "page" : undefined}
              >
                Services
              </Link>
              <button
                type="button"
                className="site-disclosure"
                aria-label="Services submenu"
                aria-haspopup="true"
                aria-expanded={activeMenu === "services"}
                aria-controls="nav-panel-services"
                onClick={() => toggleMenu("services")}
                onKeyDown={(e) => onTriggerKeyDown(e, "services")}
              >
                <Chevron open={activeMenu === "services"} />
              </button>
            </span>

            <span
              ref={solutionsTriggerRef}
              className="site-item"
              onMouseEnter={() => openMenu("solutions")}
              onMouseLeave={scheduleClose}
            >
              {/* Solutions has no page of its own, so the trigger carries the label. */}
              <button
                type="button"
                className={`site-link site-link--button${isSolutionsPage ? " is-current" : ""}`}
                aria-haspopup="true"
                aria-expanded={activeMenu === "solutions"}
                aria-controls="nav-panel-solutions"
                onClick={() => toggleMenu("solutions")}
                onKeyDown={(e) => onTriggerKeyDown(e, "solutions")}
              >
                Solutions
                <Chevron open={activeMenu === "solutions"} />
              </button>
            </span>

            <span
              ref={resourcesTriggerRef}
              className="site-item"
              onMouseEnter={() => openMenu("resources")}
              onMouseLeave={scheduleClose}
            >
              {/* Resources has no page of its own, so the trigger carries the label. */}
              <button
                type="button"
                className={`site-link site-link--button${isResourcesPage ? " is-current" : ""}`}
                aria-haspopup="true"
                aria-expanded={activeMenu === "resources"}
                aria-controls="nav-panel-resources"
                onClick={() => toggleMenu("resources")}
                onKeyDown={(e) => onTriggerKeyDown(e, "resources")}
              >
                Resources
                <Chevron open={activeMenu === "resources"} />
              </button>
            </span>

            <Link
              href="/how-we-work"
              className={`site-link${isHowWeWorkPage ? " is-current" : ""}`}
              aria-current={isHowWeWorkPage ? "page" : undefined}
            >
              How We Work
            </Link>
            <Link
              href="/about"
              className={`site-link${isAboutPage ? " is-current" : ""}`}
              aria-current={isAboutPage ? "page" : undefined}
            >
              About
            </Link>
          </nav>
        </div>

        {cta("site-cta")}

        <button
          type="button"
          ref={toggleRef}
          className="site-toggle"
          aria-label="Open menu"
          aria-expanded={mobileOpen}
          aria-controls="site-sheet"
          onClick={() => setMobileOpen(true)}
        >
          <span className="site-toggle-bar" />
          <span className="site-toggle-bar" />
        </button>
      </div>

      {/* Services: the practices as large type, and beside them what the one you are on is
          for and a real result from it. */}
      <div
        id="nav-panel-services"
        ref={(el) => {
          panelRefs.current.services = el;
        }}
        className={`site-panel site-panel--services${activeMenu === "services" ? " is-open" : ""}`}
        onMouseEnter={keepOpen}
        onMouseLeave={scheduleClose}
        onKeyDown={(e) => onPanelKeyDown(e, "services")}
      >
        {rendered === "services" && (
          <div className="site-mega">
            <ul className="site-mega-list">
              {services.map((sv, i) => (
                <li key={sv.id} style={{ "--i": i } as React.CSSProperties}>
                  <Link
                    href={`/services/${sv.slug}`}
                    className="site-mega-item"
                    data-active={i === activeService}
                    onMouseEnter={() => setActiveService(i)}
                    onFocus={() => setActiveService(i)}
                  >
                    <span className="site-mega-name">{sv.navLabel}</span>
                    <span className="site-mega-blurb">{SERVICE_BLURB[sv.id] ?? sv.short}</span>
                    <ArrowIcon />
                  </Link>
                </li>
              ))}
            </ul>
            <div className="site-mega-card" key={current.id}>
              <p className="site-mega-desc">{current.long}</p>
              {/* A practice with no published result yet shows what you get from it instead. */}
              {!result && (
                <ul className="site-mega-gets">
                  {current.deliverables.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              )}
              {result && (
                <Link href={result.href} className="site-mega-result">
                  <span className="site-mega-figure">{result.value}</span>
                  <span className="site-mega-figure-label">{result.label}</span>
                  <span className="site-mega-case">
                    {result.title}
                    <Icon as={NavArrowRight} size={14} />
                  </span>
                </Link>
              )}
            </div>
            <div className="site-mega-foot">
              <Link href="/services" className="site-mega-all">
                All services
                <Icon as={NavArrowRight} size={14} />
              </Link>
              <Link href="/readiness" className="site-mega-note">
                Not sure where to start? <span>Take the AI readiness check</span>
                <Icon as={NavArrowRight} size={14} />
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* Solutions: a way in on the left, then every solution by industry, by type of company and by campaign. */}
      <div
        id="nav-panel-solutions"
        ref={(el) => {
          panelRefs.current.solutions = el;
        }}
        className={`site-panel site-panel--services${activeMenu === "solutions" ? " is-open" : ""}`}
        onMouseEnter={keepOpen}
        onMouseLeave={scheduleClose}
        onKeyDown={(e) => onPanelKeyDown(e, "solutions")}
      >
        {rendered === "solutions" && (
          <div className="site-sol">
            <Link href="/readiness" className="site-sol-card iso-hover">
              <span className="site-sol-art" aria-hidden="true">
                <TestArt className="iso--dark" />
              </span>
              <span className="site-sol-card-text">
                <span className="site-sol-card-title">
                  AI readiness check
                  <Icon as={NavArrowRight} size={16} />
                </span>
                <span>Score one workflow in five minutes.</span>
              </span>
            </Link>
            {SOLUTIONS.map((g) => (
              <div key={g.id} className={`site-sol-group site-sol-group--${g.id}`}>
                <p id={`nav-solutions-${g.id}`} className="site-sol-head">
                  {g.head}
                </p>
                <ul aria-labelledby={`nav-solutions-${g.id}`}>
                  {g.items.map((s) => (
                    <li key={s.href}>
                      <Link href={s.href} className="site-sol-item" aria-current={pathname === s.href ? "page" : undefined}>
                        <span className="site-panel-small-label">{s.label}</span>
                        <span className="site-panel-small-blurb">{s.blurb}</span>
                      </Link>
                    </li>
                  ))}
                  {g.id === "industry" && (
                    <li>
                      <Link href="/industries" className="site-sol-item">
                        <span className="site-panel-small-label site-sol-all">
                          All industries
                          <Icon as={NavArrowRight} size={14} />
                        </span>
                      </Link>
                    </li>
                  )}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>

      <div
        id="nav-panel-resources"
        ref={(el) => {
          panelRefs.current.resources = el;
        }}
        className={`site-panel site-panel--services${activeMenu === "resources" ? " is-open" : ""}`}
        onMouseEnter={keepOpen}
        onMouseLeave={scheduleClose}
        onKeyDown={(e) => onPanelKeyDown(e, "resources")}
      >
        {rendered === "resources" && (
          <div className="site-sol site-sol--res">
            <div className="site-res-work">
              <p className="site-sol-head">Recent work</p>
              {RECENT.map((c) => (
                <Link key={c.slug} href={`/case-studies/${c.slug}`} className="site-res-case">
                  <Image src={c.image} alt="" width={132} height={88} />
                  <span>
                    <span className="site-panel-small-blurb">{c.industry}</span>
                    <span className="site-panel-small-label">{c.title}</span>
                  </span>
                </Link>
              ))}
            </div>
            {RESOURCES.map((g) => (
              <div key={g.id} className="site-sol-group">
                <p id={`nav-resources-${g.id}`} className="site-sol-head">
                  {g.head}
                </p>
                <ul aria-labelledby={`nav-resources-${g.id}`}>
                  {g.items.map((r) => (
                    <li key={r.href}>
                      <Link
                        href={r.href}
                        prefetch={r.soon ? false : undefined}
                        className="site-sol-item"
                        aria-current={pathname === r.href ? "page" : undefined}
                      >
                        <span className="site-panel-small-label">{r.label}</span>
                        <span className="site-panel-small-blurb">{r.blurb}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Phones and tablets: the menu is a full-screen sheet. Links are large, the one action is
          pinned to the foot. */}
      <div
        ref={sheetRef}
        id="site-sheet"
        className={`site-sheet${mobileOpen ? " is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        aria-hidden={!mobileOpen}
      >
        <div className="site-sheet-top">
          <Link href="/" className="site-logo is-light" aria-label={brand}>
            <span className="site-logo-clip">
              <Image src="/media/logo-bone.svg" alt="" width={538} height={125} className="site-logo-img logo-light" />
            </span>
          </Link>
          <button
            type="button"
            className="site-sheet-close"
            aria-label="Close menu"
            onClick={() => {
              // Every close path collapses every group, so the sheet reopens tidy.
              setMobileOpen(false);
              setMobileServicesOpen(false);
              setMobileSolutionsOpen(false);
              setMobileResourcesOpen(false);
              toggleRef.current?.focus();
            }}
          >
            <span className="site-toggle-bar" />
            <span className="site-toggle-bar" />
          </button>
        </div>

        <nav className="site-sheet-nav" aria-label="Menu">
          <div className="site-sheet-row" style={{ "--i": 0 } as React.CSSProperties}>
            <Link href="/services" className="site-sheet-link">
              Services
            </Link>
            <button
              type="button"
              className="site-sheet-caret"
              aria-label={mobileServicesOpen ? "Hide services" : "Show services"}
              aria-expanded={mobileServicesOpen}
              aria-controls="site-sheet-services"
              onClick={() => setMobileServicesOpen((v) => !v)}
            >
              <Chevron open={mobileServicesOpen} />
            </button>
          </div>
          {/* Collapsed groups are visibility:hidden in header.css, so their links leave the tab order
              rather than taking focus while zero pixels tall. */}
          <div id="site-sheet-services" className={`site-sheet-subs${mobileServicesOpen ? " is-open" : ""}`}>
            <div className="site-sheet-subs-inner">
              {services.map((sv) => (
                <Link key={sv.id} href={`/services/${sv.slug}`} className="site-sheet-sub">
                  {sv.navLabel}
                </Link>
              ))}
            </div>
          </div>

          <div className="site-sheet-row" style={{ "--i": 1 } as React.CSSProperties}>
            <button
              type="button"
              className="site-sheet-link site-sheet-link--button"
              aria-expanded={mobileSolutionsOpen}
              aria-controls="site-sheet-solutions"
              onClick={() => setMobileSolutionsOpen((v) => !v)}
            >
              Solutions
            </button>
            <span className="site-sheet-caret-mark" aria-hidden="true">
              <Chevron open={mobileSolutionsOpen} />
            </span>
          </div>
          <div id="site-sheet-solutions" className={`site-sheet-subs${mobileSolutionsOpen ? " is-open" : ""}`}>
            <div className="site-sheet-subs-inner">
              {SOLUTIONS.map((g) => (
                <div key={g.id} role="group" aria-labelledby={`sheet-solutions-${g.id}`} className="site-sheet-group">
                  <p id={`sheet-solutions-${g.id}`} className="site-sheet-group-head">
                    {g.head}
                  </p>
                  {g.items.map((s) => (
                    <Link key={s.href} href={s.href} className="site-sheet-sub">
                      {s.label}
                    </Link>
                  ))}
                  {g.id === "industry" && (
                    <Link href="/industries" className="site-sheet-sub">
                      All industries
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="site-sheet-row" style={{ "--i": 2 } as React.CSSProperties}>
            <button
              type="button"
              className="site-sheet-link site-sheet-link--button"
              aria-expanded={mobileResourcesOpen}
              aria-controls="site-sheet-resources"
              onClick={() => setMobileResourcesOpen((v) => !v)}
            >
              Resources
            </button>
            <span className="site-sheet-caret-mark" aria-hidden="true">
              <Chevron open={mobileResourcesOpen} />
            </span>
          </div>
          <div id="site-sheet-resources" className={`site-sheet-subs${mobileResourcesOpen ? " is-open" : ""}`}>
            <div className="site-sheet-subs-inner">
              {RESOURCES.map((g) => (
                <div key={g.id} role="group" aria-labelledby={`sheet-resources-${g.id}`} className="site-sheet-group">
                  <p id={`sheet-resources-${g.id}`} className="site-sheet-group-head">
                    {g.head}
                  </p>
                  {g.items.map((r) => (
                    <Link key={r.href} href={r.href} prefetch={r.soon ? false : undefined} className="site-sheet-sub">
                      {r.label}
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="site-sheet-row" style={{ "--i": 3 } as React.CSSProperties}>
            <Link href="/how-we-work" className="site-sheet-link">
              How We Work
            </Link>
          </div>
          <div className="site-sheet-row" style={{ "--i": 4 } as React.CSSProperties}>
            <Link href="/about" className="site-sheet-link">
              About
            </Link>
          </div>
          <div className="site-sheet-row" style={{ "--i": 5 } as React.CSSProperties}>
            <Link href="/contact" className="site-sheet-link">
              Contact
            </Link>
          </div>
        </nav>

        {cta("site-sheet-cta")}
      </div>

    </header>
  );
}
