import Icon from "./Icon";
import { NavArrowRight } from "iconoir-react";
// Shared inner markup for .btn-hero-primary / .btn-hero-outline so every
// button using either class gets the exact same arrow-in/arrow-out hover
// choreography already established by the nav CTA (.btn-primary), instead of
// each call site inventing its own animation.
export default function CtaArrow({ children }: { children: React.ReactNode }) {
  return (
    <>
      <span className="btn-primary-arrow-in">
        <Icon as={NavArrowRight} size={14} />
      </span>
      <span className="btn-primary-label">{children}</span>
      <span className="btn-primary-arrow-out">
        <Icon as={NavArrowRight} size={14} />
      </span>
    </>
  );
}
