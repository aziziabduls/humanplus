import React from "react";
import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";

export default function TermsPage() {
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
              <h1>Terms of Use</h1>
              <p>
                General terms governing the use of the HUMAN PLUS website and
                published materials.
              </p>
            </div>
            <div className="stack-4">
              <h2 className="t-card">Intellectual property</h2>
              <p className="t-body">
                All copy, visual marks, and software presented on this site are
                the property of HUMAN PLUS unless otherwise stated.
              </p>
            </div>
            <div className="stack-4">
              <h2 className="t-card">Project engagements</h2>
              <p className="t-body">
                Any product design, engineering, or advisory work is governed by
                a separate written agreement between HUMAN PLUS and its client.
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
