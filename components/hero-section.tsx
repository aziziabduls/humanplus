import React from "react";

export function HeroSection() {
  return (
    <section className="hero hero--word" data-enter="" aria-labelledby="hero-h">
      <div className="wrap">
        <div className="hero-text hero__in">
          <h1 id="hero-h" data-ly-letters="wght">
            Digital products built for{" "}
            <span
              className="ly-word"
              data-ly-word='["teams.","founders.","progress."]'
            >
              people.
            </span>
          </h1>
          <div className="grid hero__foot">
            <div className="span-6">
              <p className="hero__lead">
                HUMAN PLUS brings together human insight, interface design, and
                software engineering to build useful digital products and
                experiments.
              </p>
              <div className="btn-row">
                <a className="btn btn--primary" href="#enquiry">
                  Start a conversation
                  <svg
                    className="m-arrow"
                    viewBox="0 0 12 12"
                    aria-hidden="true"
                  >
                    <path className="m-arrow__stem" d="M1 6h8" />
                    <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
                  </svg>
                </a>
                <a className="btn btn--secondary" href="#capabilities">
                  See capabilities
                </a>
              </div>
            </div>
            <dl className="hero__facts hero__facts--col span-5 start-8">
              <div>
                <dt>Practices</dt>
                <dd>3 connected disciplines</dd>
              </div>
              <div>
                <dt>Process</dt>
                <dd>4-step product delivery</dd>
              </div>
              <div>
                <dt>Model</dt>
                <dd>1 studio, products &amp; ventures</dd>
              </div>
              <div>
                <dt>Positioning</dt>
                <dd>Human First. Technology Forward.</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
