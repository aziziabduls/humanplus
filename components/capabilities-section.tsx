import React from "react";

const CAPABILITIES = [
  {
    title: "Digital Products",
    kind: "product" as const,
    icons: [
      { id: "figma", label: "Figma" },
      { id: "framer", label: "Framer" },
      { id: "storybook", label: "Storybook" },
    ],
    items: [
      "Product discovery and strategy",
      "UX and interface design",
      "Web and mobile application development",
      "Product iteration and optimization",
    ],
  },
  {
    title: "Technology & Engineering",
    kind: "engineering" as const,
    icons: [
      { id: "typescript", label: "TypeScript" },
      { id: "nextjs", label: "Next.js" },
      { id: "nodejs", label: "Node.js" },
      { id: "postgres", label: "PostgreSQL" },
    ],
    items: [
      "Software architecture",
      "Frontend and backend engineering",
      "API and platform integration",
      "Automation and intelligent systems",
    ],
  },
  {
    title: "Creative Technology",
    kind: "creative" as const,
    icons: [
      { id: "react", label: "React" },
      { id: "docker", label: "Docker" },
      { id: "github", label: "GitHub" },
      { id: "vercel", label: "Vercel" },
    ],
    items: [
      "Digital experiences",
      "Prototyping and experimentation",
      "Design systems",
      "Human-centered interaction design",
    ],
  },
];

function CapabilityVisual({ kind }: { kind: "product" | "engineering" | "creative" }) {
  if (kind === "product") {
    return (
      <svg width="340" height="200" viewBox="0 0 340 200" fill="none" role="img" aria-label="Wireframe interface grid for digital product design">
        <rect x="12" y="12" width="316" height="176" rx="8" fill="#17191B" stroke="#F0EEE8" strokeWidth="1.5" />
        <rect x="30" y="34" width="116" height="132" rx="4" fill="#E4775E" />
        <rect x="164" y="34" width="144" height="24" rx="3" fill="#F0EEE8" />
        <rect x="164" y="74" width="120" height="18" rx="3" fill="#AEB9A5" />
        <rect x="164" y="108" width="96" height="18" rx="3" fill="#676969" />
      </svg>
    );
  }
  if (kind === "engineering") {
    return (
      <svg width="340" height="200" viewBox="0 0 340 200" fill="none" role="img" aria-label="Connected nodes representing software architecture">
        <rect x="12" y="12" width="316" height="176" rx="8" fill="#17191B" stroke="#F0EEE8" strokeWidth="1.5" />
        <line x1="88" y1="100" x2="252" y2="100" stroke="#F0EEE8" strokeWidth="2.5" />
        <rect x="30" y="64" width="64" height="72" rx="4" fill="#F0EEE8" />
        <rect x="138" y="64" width="64" height="72" rx="4" fill="#E4775E" />
        <rect x="246" y="64" width="64" height="72" rx="4" fill="#AEB9A5" />
      </svg>
    );
  }
  return (
    <svg width="340" height="200" viewBox="0 0 340 200" fill="none" role="img" aria-label="Modular design system tokens and components">
      <rect x="12" y="12" width="316" height="176" rx="8" fill="#17191B" stroke="#F0EEE8" strokeWidth="1.5" />
      <rect x="34" y="34" width="76" height="132" rx="4" fill="#F0EEE8" />
      <rect x="132" y="34" width="76" height="58" rx="4" fill="#E4775E" />
      <rect x="132" y="108" width="76" height="58" rx="4" fill="#676969" />
      <rect x="230" y="34" width="76" height="132" rx="4" fill="#AEB9A5" />
    </svg>
  );
}

export function CapabilitiesSection() {
  return (
    <section
      className="section ground-inverse"
      id="capabilities"
      aria-labelledby="capabilities-h"
    >
      <div className="wrap">
        <div className="section-head">
          <h2 id="capabilities-h">
            Product, engineering, and creative technology capabilities.
          </h2>
        </div>
        <div className="grid">
          {CAPABILITIES.map((group) => (
            <div key={group.title} className="cap-group span-4">
              <div className="frame cap-group__visual" data-visual="">
                <CapabilityVisual kind={group.kind} />
              </div>
              <div className="cap-group__icons">
                {group.icons.map((icon) => (
                  <span key={icon.id} className="cap-group__tile">
                    <img
                      src={`/assets/icons/${icon.id}.svg`}
                      alt={icon.label}
                      width="24"
                      height="24"
                    />
                  </span>
                ))}
              </div>
              <h3 className="t-card">{group.title}</h3>
              <ul className="cap-group__list">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
