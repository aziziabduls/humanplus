import React from "react";
import { BrandMark } from "./brand-mark";

export function SiteHeader() {
  return (
    <header className="nav nav--split">
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">
          Skip to content
        </a>
        <a className="nav__logo" href="#top" aria-label="HUMAN PLUS home">
          <BrandMark />
        </a>
        <nav className="nav__links" aria-label="Main">
          <div className="nav__item">
            <a className="nav__link" href="#about">
              About
            </a>
          </div>
          <div className="nav__item">
            <a className="nav__link" href="#principles">
              Principles
            </a>
          </div>
          <div className="nav__item">
            <a className="nav__link" href="#capabilities">
              Capabilities
            </a>
          </div>
          <div className="nav__item">
            <a className="nav__link" href="#approach">
              Approach
            </a>
          </div>
        </nav>
        <div className="nav__actions">
          <a className="btn btn--primary" href="#enquiry">
            Start a conversation
          </a>
        </div>
        <button
          className="nav__toggle"
          type="button"
          aria-expanded="false"
          aria-label="Menu"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 18 18"
            aria-hidden="true"
          >
            <path
              d="M2 5h14M2 13h14"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>
    </header>
  );
}
