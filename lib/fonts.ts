import { restoreScript } from "@/lib/switcher";

export const FONTS_KEY = "signiance-fonts";

/** Headline font, then text font; `text` is left out when one family does both. The first is the default.
 *  Loaded in app/fonts.ts, set in app/fonts.css. */
export const FONT_PAIRS: readonly { id: string; name: string; display: string; text?: string }[] = [
  { id: "bricolage", name: "Bricolage Grotesque + Geist", display: "Bricolage Grotesque", text: "Geist" },
  { id: "geist", name: "Geist", display: "Geist" },
  { id: "inter", name: "Inter Tight + Inter", display: "Inter Tight", text: "Inter" },
  { id: "manrope", name: "Manrope + Inter", display: "Manrope", text: "Inter" },
  { id: "hanken", name: "Hanken Grotesk", display: "Hanken Grotesk" },
  { id: "dm", name: "DM Sans", display: "DM Sans" },
  { id: "source", name: "Source Serif 4 + Geist", display: "Source Serif 4", text: "Geist" },
  { id: "instrument", name: "Instrument Serif + Inter", display: "Instrument Serif", text: "Inter" },
  { id: "playfair", name: "Playfair Display + Montserrat", display: "Playfair Display", text: "Montserrat" },
  { id: "merriweather", name: "Merriweather + Inter", display: "Merriweather", text: "Inter" },
];

export const fontsScript = restoreScript("fonts", FONTS_KEY, FONT_PAIRS);
