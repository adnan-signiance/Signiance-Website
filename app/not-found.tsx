import type { Metadata } from "next";
import Link from "next/link";
import BoardPage from "@/components/board/BoardPage";
import { Action, BoardHero } from "@/components/board/kit";
import { QuestionArt } from "@/components/iso/art";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you were looking for doesn't exist or has moved.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <BoardPage>
      <BoardHero
        title="This page shipped somewhere else"
        art={QuestionArt}
        tone="pine"
        meta="Error 404"
        lead={<p>The page you&apos;re looking for doesn&apos;t exist or has moved. Let&apos;s get you back on track.</p>}
      >
        <Action href="/">Back to homepage</Action>
        <Link href="/case-studies" className="hv-link hv-link--line">
          See our work
        </Link>
      </BoardHero>
    </BoardPage>
  );
}
