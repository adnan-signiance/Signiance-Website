import { CogsArt, LoanArt, RouteArt, SamplesArt, ScalesArt, ScreensArt, ShopArt } from "../iso/industries";
import type { Art, Tone } from "./kit";

/** Each industry's drawing and ground, the same wherever it appears. */
export const INDUSTRY: Record<string, { art: Art; tone: Tone }> = {
  logistics: { art: RouteArt, tone: "pine" },
  healthcare: { art: SamplesArt, tone: "pale" },
  "financial-services": { art: LoanArt, tone: "ink" },
  legal: { art: ScalesArt, tone: "mid" },
  "retail-and-food": { art: ShopArt, tone: "volt" },
  engineering: { art: CogsArt, tone: "pale" },
  "saas-and-sales": { art: ScreensArt, tone: "pine" },
};
