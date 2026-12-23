import Link from "next/link";
import BoardPage from "./board/BoardPage";
import { Action, BoardHero } from "./board/kit";
import { AnswersArt } from "./iso/art";

/**
 * Shown at /blog until the first post is published in the CMS. The page that renders this marks itself
 * noindex while it does. It says what is coming and sends the visitor to what already exists.
 */
export default function BlogComingSoon() {
  return (
    <BoardPage>
      <BoardHero
        title="Field notes, coming soon"
        art={AnswersArt}
        tone="pale"
        lead={
          <p>
            Writing on shipping cloud infrastructure and production AI, from the engagements we run, not theory. Until
            then, see what we&apos;ve already delivered.
          </p>
        }
      >
        <Action href="/case-studies">Browse case studies</Action>
        <Link href="/how-we-work" className="hv-link hv-link--line">
          How we work
        </Link>
      </BoardHero>
    </BoardPage>
  );
}
