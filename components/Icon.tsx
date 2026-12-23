import type { ComponentType, SVGProps } from "react";

/**
 * THE ONE ICON SET: Iconoir (iconoir.com, MIT), drawn as 1.5px outlines on a 24px grid with round caps
 * and joins, which is what the Signiance design system asks for and sits well beside Bricolage
 * Grotesque's soft terminals. Every icon on the site comes through here, so none is hand-drawn and no
 * second set creeps in.
 *
 * The stroke is scaled with the size so the line always renders at 1.5px, whether the icon is a 14px
 * chevron in a button or a 24px mark on a card. Icons are decorative by default (aria-hidden); give a
 * label to the control that holds them, not to the icon.
 */
type Glyph = ComponentType<SVGProps<SVGSVGElement>>;

export default function Icon({
  as: G,
  size = 16,
  stroke = 1.5,
  ...rest
}: { as: Glyph; size?: number; stroke?: number } & Omit<SVGProps<SVGSVGElement>, "stroke">) {
  return <G width={size} height={size} strokeWidth={(stroke * 24) / size} aria-hidden="true" focusable="false" {...rest} />;
}
