import type { ComponentType, SVGProps } from "react";
import {
  ChatBubble,
  Compass,
  Database,
  Flash,
  Link,
  Network,
  PageSearch,
  Rocket,
  Shield,
  ShieldCheck,
  Sparks,
  Star,
  TriangleFlag,
} from "iconoir-react";
import Icon from "./Icon";

export type IconName =
  | "layers"
  | "network"
  | "doc-search"
  | "rocket"
  | "chat"
  | "shield"
  | "check-shield"
  | "flag"
  | "bolt"
  | "target"
  | "star"
  | "compass"
  | "link";

// Each practice's mark, from the site's one icon set (Iconoir, see Icon.tsx).
const glyphs: Record<IconName, ComponentType<SVGProps<SVGSVGElement>>> = {
  layers: Database,
  network: Network,
  "doc-search": PageSearch,
  rocket: Rocket,
  chat: ChatBubble,
  shield: Shield,
  "check-shield": ShieldCheck,
  flag: TriangleFlag,
  bolt: Flash,
  target: Sparks,
  star: Star,
  compass: Compass,
  link: Link,
};

export default function PracticeIcon({
  name,
  color = "var(--color-accent)",
  size = 20,
}: {
  name: IconName;
  color?: string;
  size?: number;
}) {
  return <Icon as={glyphs[name]} size={size} style={{ color }} />;
}

export const serviceIcon: Record<string, IconName> = {
  s1: "layers",
  s2: "network",
  s3: "doc-search",
  s4: "rocket",
  s5: "chat",
};

// Literal hex, deliberately not tokens: these values are concatenated with a
// two-digit alpha suffix at the call sites (`${accent}17`, `${accent}55`) to make
// translucent tints and gradient scrims. `var(--x)17` is not valid CSS, so the
// raw value has to survive to the point of use. Keep in step with the
// --color-accent-* tokens in globals.css if those ever change.
export const serviceColor: Record<string, string> = {
  s1: "#152F85",
  s2: "#193DAA",
  s3: "#2C55C4",
  s4: "#4F6FDB",
  s5: "#5C81DF",
};
