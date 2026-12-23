import type { ReactNode } from "react";
import "../../app/home-v2.css";
import "../../app/home-iso.css";
import "../../app/board.css";
import PageShell from "../PageShell";
import HomeRoot from "../home/HomeRoot";

/** Every page but the home page: the same frame, tokens and entrances as the home page. */
export default function BoardPage({ children }: { children: ReactNode }) {
  return (
    <PageShell home>
      <HomeRoot>{children}</HomeRoot>
    </PageShell>
  );
}
