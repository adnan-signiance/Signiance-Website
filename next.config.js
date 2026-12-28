/** @type {import('next').NextConfig} */

const { legacyRedirects } = require("./redirects/legacy");
const { imageHosts } = require("./lib/cms/wordpressHosts");

// The booking page. Kept in one place so the policy
// below and the embed in components/CalBooking.tsx cannot drift apart. The
// Calendly page is a plain iframe, so only frame-src needs to allow it; its own
// scripts and requests run inside the frame under Calendly's policy, not ours.
const BOOKING_ORIGIN = "https://calendly.com";

// The claim form on the Kiro credits page (lib/kiro.ts), a plain iframe like the booking page.
const CLAIM_FORM_ORIGIN = "https://form.prospectconnect.ai";

// The enquiry forms post to a Google Apps Script web app (lib/contactDelivery.ts).
// It answers with a redirect from script.google.com to script.googleusercontent.com,
// and connect-src is enforced on every hop, so both origins are needed.
const FORM_ORIGINS = "https://script.google.com https://script.googleusercontent.com";

// Case-study and blog images are served from Sanity's CDN. Only listed when the CMS
// is configured, so a build without it keeps the original "no remote images" policy.
const SANITY_PROJECT = process.env.SANITY_PROJECT_ID;

// Blog posts and their pictures come from WordPress when this is set.
const WORDPRESS = process.env.WORDPRESS_URL;
const WORDPRESS_IMAGE_HOSTS = WORDPRESS ? imageHosts(WORDPRESS) : [];

const CMS_IMAGE_ORIGIN = [
  ...(SANITY_PROJECT ? ["https://cdn.sanity.io"] : []),
  ...WORDPRESS_IMAGE_HOSTS.map((host) => `https://${host}`),
].join(" ");

/**
 * Content Security Policy.
 *
 * 'unsafe-inline' is required in both script-src and style-src and is not an
 * oversight: Next.js emits an inline bootstrap script, and this codebase styles
 * almost everything with inline `style` attributes. Removing either would mean
 * a nonce-based policy and a move away from inline styles — tracked as part of
 * the Phase 6 styling work, not something to change underneath it.
 *
 * Even with those allowances the policy still restricts which *origins* can be
 * contacted, which is the main value here.
 */
const csp = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "form-action 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob: ${CMS_IMAGE_ORIGIN}`.trim(),
  "font-src 'self' data:",
  `connect-src 'self' ${FORM_ORIGINS}`,
  `frame-src ${BOOKING_ORIGIN} ${CLAIM_FORM_ORIGIN}`,
  "media-src 'self'",
  "worker-src 'self' blob:",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  // Shipped in report-only mode first. The policy has not yet been exercised
  // against the live Calendly embed in a real browser, and a CSP that silently
  // breaks the booking widget would be worse than none. Verify in devtools that
  // no violations are reported, then rename this header to
  // `Content-Security-Policy` to enforce it.
  { key: "Content-Security-Policy-Report-Only", value: csp },

  // Enforced: none of these can break a page that renders correctly today.
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-DNS-Prefetch-Control", value: "on" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  },
  // Two years, preloadable. Only sent over HTTPS by browsers, so it is inert
  // during local development.
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

// Names this build, so its workers can share one download of the blog (lib/cms/buildSnapshot.ts).
// They start with this process's environment and keep the value it set.
process.env.BLOG_BUILD_ID ??= String(Date.now());

const nextConfig = {
  // The development badge sits bottom left by default, on top of the font switcher. Errors still show.
  devIndicators: false,

  // The first page to need the blog waits for all of it, which a slow WordPress can stretch.
  staticPageGenerationTimeout: 180,

  // `images.remotePatterns` previously allowed commons.wikimedia.org, which the
  // site never used. Every image is local unless the CMS is configured, and then
  // the only remote origin is that project's own path on Sanity's CDN.
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      // Scoped to this project's path, so the optimiser cannot be used to proxy
      // anyone else's images from the same CDN.
      ...(SANITY_PROJECT
        ? [{ protocol: "https", hostname: "cdn.sanity.io", pathname: `/images/${SANITY_PROJECT}/**` }]
        : []),
      ...WORDPRESS_IMAGE_HOSTS.map((hostname) => ({
        protocol: "https",
        hostname,
        pathname: hostname === "cdn.outrank.so" ? "/**" : "/wp-content/uploads/**",
      })),
    ],
  },

  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },

  // The old WordPress addresses, sent to their new homes (see redirects/legacy.js). The post
  // redirects point at /blog/<slug>, which exists only when the CMS is configured.
  async redirects() {
    return legacyRedirects({ posts: Boolean(SANITY_PROJECT || WORDPRESS) });
  },
};

module.exports = nextConfig;
