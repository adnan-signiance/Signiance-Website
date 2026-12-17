import type { ReactNode } from "react";
import CornerDots from "@/components/CornerDots";

/**
 * One row of the home page's board. Every section keeps the site's frame: it closes on its own line,
 * with the corner marks where that line meets the rails (CornerDots, as on every other page). `board`
 * sections hold tiles fitted to the frame with the board's narrow margin all round; the others hold a
 * heading and their content with the section rhythm above and below.
 */
export default function Section({
  id,
  className = "",
  labelledBy,
  board = false,
  children,
}: {
  id?: string;
  className?: string;
  labelledBy?: string;
  board?: boolean;
  children: ReactNode;
}) {
  return (
    <section id={id} className={`hv-sec${board ? " hv-sec--board" : ""} ${className}`.trim()} aria-labelledby={labelledBy}>
      {children}
      <CornerDots />
    </section>
  );
}
