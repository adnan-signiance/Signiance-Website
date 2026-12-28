import {
  Bricolage_Grotesque,
  DM_Sans,
  Geist,
  Hanken_Grotesk,
  Instrument_Serif,
  Inter,
  Inter_Tight,
  Manrope,
  Merriweather,
  Montserrat,
  Playfair_Display,
  Source_Serif_4,
} from "next/font/google";

/**
 * Every font the site can be shown in, self-hosted through next/font rather than fetched from
 * fonts.googleapis.com: no third-party request, and none leaves the visitor's browser to Google.
 *
 * Each exposes a CSS variable, since the family name next/font generates is hashed and not stable.
 * app/fonts.css turns them into the pairs of lib/fonts.ts, as --font-display and --font-sans.
 */

// The site's own pair. Bricolage is the variable file: it carries 200-800 and the optical-size axis.
// Optical sizing is on inside the page frame (scale.css), where large type gets the display cut with
// its own letter spacing, and off outside it (globals.css).
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], axes: ["opsz"], variable: "--font-bricolage", display: "swap" });
const geist = Geist({ subsets: ["latin"], weight: ["300", "400", "500", "600"], variable: "--font-geist", display: "swap" });

// The other pairs. Not preloaded: a browser fetches one only when it is on the page.
const interTight = Inter_Tight({ subsets: ["latin"], variable: "--font-inter-tight", display: "swap", preload: false });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap", preload: false });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap", preload: false });
const hanken = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken", display: "swap", preload: false });
const dmSans = DM_Sans({ subsets: ["latin"], axes: ["opsz"], variable: "--font-dm-sans", display: "swap", preload: false });
const sourceSerif = Source_Serif_4({ subsets: ["latin"], axes: ["opsz"], variable: "--font-source-serif", display: "swap", preload: false });
const instrumentSerif = Instrument_Serif({ subsets: ["latin"], weight: "400", variable: "--font-instrument-serif", display: "swap", preload: false });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", display: "swap", preload: false });
const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat", display: "swap", preload: false });
const merriweather = Merriweather({ subsets: ["latin"], axes: ["opsz"], variable: "--font-merriweather", display: "swap", preload: false });

export const fontVariables = [bricolage, geist, interTight, inter, manrope, hanken, dmSans, sourceSerif, instrumentSerif, playfair, montserrat, merriweather]
  .map((font) => font.variable)
  .join(" ");
