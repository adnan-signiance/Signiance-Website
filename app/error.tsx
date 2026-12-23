"use client";

import { useEffect } from "react";
import Link from "next/link";
import BoardPage from "@/components/board/BoardPage";
import { BoardHero } from "@/components/board/kit";
import { QuestionArt } from "@/components/iso/art";
import { contactEmail } from "@/lib/data";
import { reportError } from "@/lib/observability";

/**
 * Route-level error boundary.
 *
 * Without this, an unhandled render error showed Next's default error screen —
 * unbranded, with no way back and no way to reach us. A visitor who hits an
 * error is still a prospect, so this keeps the header, the footer and a route to
 * a conversation.
 */
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    reportError(error, { boundary: "route" });
  }, [error]);

  return (
    <BoardPage>
      <BoardHero
        title="That page didn't load"
        art={QuestionArt}
        tone="ink"
        meta={error.digest ? `Reference ${error.digest}` : undefined}
        lead={
          <p>
            The error has been logged on our side. Try again, and if it keeps happening email{" "}
            <a href={`mailto:${contactEmail}`} className="hv-link hv-link--line">
              {contactEmail}
            </a>{" "}
            and we will look into it.
          </p>
        }
      >
        <button type="button" onClick={reset} className="btn-hero-primary hv-press" style={{ cursor: "pointer" }}>
          Try again
        </button>
        <Link href="/" className="hv-link hv-link--line">
          Back to homepage
        </Link>
      </BoardHero>
    </BoardPage>
  );
}
