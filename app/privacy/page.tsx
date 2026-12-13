import React from "react";
import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";

export default function PrivacyPage() {
  return (
    <>
      <header className="nav nav--split">
        <div className="wrap nav__bar">
          <a className="skip-link" href="#top">
            Skip to content
          </a>
          <Link className="nav__logo" href="/">
            <BrandMark />
          </Link>
          <div className="nav__actions">
            <Link className="btn btn--primary" href="/#enquiry">
              Start a conversation
            </Link>
          </div>
        </div>
      </header>
      <main id="top">
        <section className="section">
          <div className="wrap stack-6" style={{ maxWidth: "72ch" }}>
            <div className="section-head">
              <h1>Privacy Policy</h1>
              <p>
                HUMAN PLUS respects your privacy and collects only the
                information you choose to share when starting a conversation.
              </p>
            </div>
            <div className="stack-4">
              <h2 className="t-card">Information you share</h2>
              <p className="t-body">
                When you submit an enquiry, we receive your name, email address,
                and project focus solely to respond to your message. We do not
                sell, rent, or distribute contact details to third parties.
              </p>
            </div>
            <div className="stack-4">
              <h2 className="t-card">Cookies and analytics</h2>
              <p className="t-body">
                This website does not use third-party advertising trackers or
                behavioral profiling cookies.
              </p>
            </div>
            <p>
              <Link className="link" href="/">
                Return to HUMAN PLUS
              </Link>
            </p>
          </div>
        </section>
      </main>
    </>
  );
}
