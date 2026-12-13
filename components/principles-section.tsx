import React from "react";

const PRINCIPLES = [
  {
    number: "01",
    title: "Human",
    summary: "Human-centered products",
    description:
      "Understand people, their constraints, and their goals before choosing any technology or architecture.",
    glyph: "circle" as const,
  },
  {
    number: "02",
    title: "Technology",
    summary: "Software architecture",
    description:
      "Use engineering and emerging tools to solve real problems, not to add unnecessary complexity.",
    glyph: "cross" as const,
  },
  {
    number: "03",
    title: "Progress",
    summary: "Measurable product progress",
    description:
      "Measure every product by the value created, the friction removed, and the possibilities opened.",
    glyph: "grid" as const,
  },
];

function PrincipleDiagram({ kind }: { kind: "circle" | "cross" | "grid" }) {
  if (kind === "circle") {
    return (
      <svg
        width="360"
        height="220"
        viewBox="0 0 360 220"
        fill="none"
        role="img"
        aria-label="Concentric geometric circles representing human focus"
      >
        <circle cx="180" cy="110" r="88" fill="#FFFFFF" stroke="#17191B" strokeWidth="1.5" />
        <circle cx="180" cy="110" r="54" fill="#F0EEE8" stroke="#17191B" strokeWidth="1.5" />
        <circle cx="180" cy="110" r="18" fill="#E4775E" />
      </svg>
    );
  }
  if (kind === "cross") {
    return (
      <svg
        width="360"
        height="220"
        viewBox="0 0 360 220"
        fill="none"
        role="img"
        aria-label="Intersecting horizontal and vertical axes representing the H+ mark"
      >
        <rect x="60" y="28" width="240" height="164" rx="8" fill="#FFFFFF" stroke="#17191B" strokeWidth="1.5" />
        <line x1="84" y1="110" x2="276" y2="110" stroke="#D8D6CF" strokeWidth="2" />
        <line x1="180" y1="48" x2="180" y2="172" stroke="#D8D6CF" strokeWidth="2" />
        <path d="M128 110h104M180 58v104" stroke="#17191B" strokeWidth="4" strokeLinecap="square" />
        <rect x="168" y="98" width="24" height="24" fill="#E4775E" />
      </svg>
    );
  }
  return (
    <svg
      width="360"
      height="220"
      viewBox="0 0 360 220"
      fill="none"
      role="img"
      aria-label="Stepped geometric blocks representing measurable product progress"
    >
      <rect x="64" y="130" width="64" height="60" fill="#FFFFFF" stroke="#17191B" strokeWidth="1.5" />
      <rect x="148" y="84" width="64" height="106" fill="#17191B" />
      <rect x="232" y="34" width="64" height="156" fill="#AEB9A5" stroke="#17191B" strokeWidth="1.5" />
      <circle cx="264" cy="66" r="8" fill="#E4775E" />
    </svg>
  );
}

export function PrinciplesSection() {
  return (
    <section
      className="section"
      id="principles"
      aria-labelledby="principles-h"
    >
      <div className="wrap">
        <div className="section-head">
          <h2 id="principles-h">
            Three principles behind every product.{" "}
            <span className="muted">People first, technology second.</span>
          </h2>
        </div>
        <div className="grid">
          {PRINCIPLES.map((item) => (
            <article
              key={item.number}
              className="card m-nolift span-4 principle-card"
            >
              <div className="frame principle-card__panel" data-visual="">
                <PrincipleDiagram kind={item.glyph} />
              </div>
              <span className="principle-card__num">
                {item.number} — {item.title}
              </span>
              <div>
                <h3 className="t-card">{item.summary}</h3>
                <p className="t-body" style={{ marginTop: "var(--s-2)" }}>
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
