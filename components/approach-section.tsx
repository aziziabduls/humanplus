import React from "react";

const STEPS = [
  {
    number: "01",
    title: "Understand product context",
    description: "Learn about people, context, and the actual problem.",
  },
  {
    number: "02",
    title: "Explore product prototypes",
    description: "Shape ideas, test assumptions, and identify opportunities.",
  },
  {
    number: "03",
    title: "Build production software",
    description: "Design and engineer a practical, usable solution.",
  },
  {
    number: "04",
    title: "Evolve product releases",
    description: "Learn from real use and improve continuously.",
  },
];

export function ApproachSection() {
  return (
    <section className="section" id="approach" aria-labelledby="approach-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="approach-h">
            Our four-step product approach.{" "}
            <span className="muted">From right questions to shipped work.</span>
          </h2>
        </div>
        <div className="frame approach-diagram" data-visual="">
          <svg
            width="1200"
            height="108"
            viewBox="0 0 1200 108"
            fill="none"
            role="img"
            aria-label="Four-stage product delivery flow: Understand, Explore, Build, Evolve"
          >
            <line x1="120" y1="54" x2="1080" y2="54" stroke="#D8D6CF" strokeWidth="2" />
            <rect x="60" y="18" width="180" height="72" rx="8" fill="#F0EEE8" stroke="#17191B" strokeWidth="1.5" />
            <circle cx="90" cy="54" r="8" fill="#17191B" />
            <rect x="112" y="42" width="96" height="10" rx="2" fill="#17191B" />
            <rect x="112" y="60" width="68" height="8" rx="2" fill="#777A78" />

            <rect x="340" y="18" width="180" height="72" rx="8" fill="#F0EEE8" stroke="#17191B" strokeWidth="1.5" />
            <circle cx="370" cy="54" r="8" fill="#E4775E" />
            <rect x="392" y="42" width="96" height="10" rx="2" fill="#17191B" />
            <rect x="392" y="60" width="68" height="8" rx="2" fill="#777A78" />

            <rect x="620" y="18" width="180" height="72" rx="8" fill="#17191B" />
            <circle cx="650" cy="54" r="8" fill="#E4775E" />
            <rect x="672" y="42" width="96" height="10" rx="2" fill="#F0EEE8" />
            <rect x="672" y="60" width="68" height="8" rx="2" fill="#AEB9A5" />

            <rect x="900" y="18" width="240" height="72" rx="8" fill="#AEB9A5" stroke="#17191B" strokeWidth="1.5" />
            <circle cx="930" cy="54" r="8" fill="#17191B" />
            <rect x="952" y="42" width="144" height="10" rx="2" fill="#17191B" />
            <rect x="952" y="60" width="98" height="8" rx="2" fill="#17191B" fillOpacity="0.6" />
          </svg>
        </div>
        <div className="grid">
          {STEPS.map((step) => (
            <div key={step.number} className="approach-step span-3">
              <span className="approach-step__num">{step.number}</span>
              <h3 className="t-card">{step.title}</h3>
              <p className="t-body muted">{step.description}</p>
            </div>
          ))}
        </div>
        <div className="exploring-note grid">
          <div className="span-6">
            <p className="exploring-note__label">What we are exploring</p>
            <p className="exploring-note__text">
              Ideas are only the beginning. Alongside client engagements, HUMAN
              PLUS develops internal prototypes in human-computer interaction,
              adaptive interfaces, and software tooling.
            </p>
          </div>
          <div className="span-5 start-8">
            <p className="exploring-note__label">Who we work with</p>
            <p className="exploring-note__text">
              Founders, product teams, and organizations looking for a long-term
              technology partner to take an idea from discovery to production.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
