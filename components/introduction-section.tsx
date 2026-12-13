import React from "react";

export function IntroductionSection() {
  return (
    <section
      className="section statement"
      id="about"
      data-moment="word-highlight"
      aria-label="Human-centered technology"
    >
      <div className="wrap">
        <p className="t-label">Human-centered technology</p>
        <p className="mo-wh__text">
          Technology is the tool. <strong>Human progress</strong> is the point.
          We start by understanding people, then combine deliberate design and
          engineering to build digital experiences that are useful and
          intuitive.
        </p>
        <p className="statement__sub">
          HUMAN PLUS operates as a technology-led studio with the flexibility to
          partner on client products, run internal experiments, and develop new
          ventures.
        </p>
      </div>
    </section>
  );
}
