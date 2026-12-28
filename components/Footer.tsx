import Image from "next/image";
import Link from "next/link";
import CookieSettingsButton from "./CookieSettingsButton";
import Icon from "./Icon";
import { Facebook, Instagram, Linkedin, X, Youtube } from "iconoir-react";
import { brand, footerColumns, socialLinks } from "@/lib/data";
import { ASK_AI } from "@/lib/askAi";

const socials = [
  {
    label: "LinkedIn",
    href: socialLinks.linkedin,
    icon: Linkedin,
  },
  {
    label: "X (Twitter)",
    href: socialLinks.x,
    icon: X,
  },
  {
    label: "Instagram",
    href: socialLinks.instagram,
    icon: Instagram,
  },
  {
    label: "Facebook",
    href: socialLinks.facebook,
    icon: Facebook,
  },
  {
    label: "YouTube",
    href: socialLinks.youtube,
    icon: Youtube,
  },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link href="/" className="footer-logo">
            <Image src="/media/logo-bone.svg" alt={brand} width={538} height={125} className="logo-light" />
          </Link>
          <p className="footer-tagline">An AI-native engineering company. From AI potential to production impact.</p>
          <div className="footer-socials">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Signiance on ${s.label}`}
                className="social-icon-link"
              >
                <Icon as={s.icon} size={18} />
              </a>
            ))}
          </div>
          <div className="footer-ask">
            <h2 className="footer-col-head" id="footer-ask">
              Ask an LLM about Signiance
            </h2>
            <ul aria-labelledby="footer-ask">
              {ASK_AI.map((a) => (
                <li key={a.label}>
                  <a href={a.href} target="_blank" rel="noopener noreferrer" className="footer-ask-link">
                    {a.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* A labelled landmark with a heading per column, so assistive technology users can jump
            to the footer links and between its groups. */}
        <nav className="footer-links-grid" aria-label="Footer">
          {footerColumns.map((col) => (
            <div key={col.head} className="footer-col">
              <h2 className="footer-col-head">{col.head}</h2>
              {col.items.map((it) => (
                <Link key={it.label} href={it.href} className="footer-link">
                  {it.label}
                </Link>
              ))}
            </div>
          ))}
        </nav>
      </div>

      <div className="footer-bottom">
        <span>© 2026 {brand}</span>
        <span className="footer-legal">
          <Link href="/privacy" className="footer-link">
            Privacy
          </Link>
          <Link href="/terms" className="footer-link">
            Terms
          </Link>
          <Link href="/security" className="footer-link">
            Security
          </Link>
          <CookieSettingsButton />
        </span>
      </div>

    </footer>
  );
}
