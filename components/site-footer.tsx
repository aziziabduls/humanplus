import React from "react";
import Link from "next/link";
import { BrandMark } from "./brand-mark";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer closing" id="contact" aria-labelledby="close-h">
      <div className="wrap">
        <div className="closing__cta close--type">
          <div className="section-head">
            <h2 id="close-h">Have a meaningful problem to solve?</h2>
            <p>Let us explore how thoughtful technology can move it forward.</p>
          </div>
          <a className="btn btn--primary btn--xl btn--wide" href="#enquiry">
            Start a conversation
            <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
              <path className="m-arrow__stem" d="M1 6h8" />
              <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
            </svg>
          </a>
        </div>
        <div className="closing__links">
          <div className="grid">
            <div className="span-6 stack-4">
              <a
                className="nav__logo"
                href="#top"
                aria-label="HUMAN PLUS back to top"
              >
                <BrandMark />
              </a>
              <p className="footer__lede">Human First. Technology Forward.</p>
            </div>
            <div className="span-2 footer__col">
              <h3>Philosophy</h3>
              <ul>
                <li>
                  <a href="#about">About</a>
                </li>
                <li>
                  <a href="#principles">Principles</a>
                </li>
              </ul>
            </div>
            <div className="span-2 footer__col">
              <h3>Practice</h3>
              <ul>
                <li>
                  <a href="#capabilities">Capabilities</a>
                </li>
                <li>
                  <a href="#approach">Approach</a>
                </li>
              </ul>
            </div>
            <div className="span-2 footer__col">
              <h3>Connect</h3>
              <ul>
                <li>
                  <a href="#enquiry">Enquiry</a>
                </li>
                <li>
                  <Link href="/privacy/">Privacy</Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="footer__legal">
            <span>&copy; {year} HUMAN PLUS</span>
            <span>
              <Link href="/privacy/">Privacy</Link> &nbsp;{" "}
              <Link href="/terms/">Terms</Link>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
