import React from "react";

export function EnquirySection() {
  return (
    <section
      className="section ground-surface"
      id="enquiry"
      aria-labelledby="enquiry-h"
    >
      <div className="wrap grid">
        <div className="span-6">
          <div className="section-head">
            <h2 id="enquiry-h">Start a conversation about your product.</h2>
            <p>
              Share what you are building or exploring. We review every note and
              follow up directly to arrange an introductory call.
            </p>
          </div>
          <div className="frame enquiry-visual" data-visual="">
            <svg
              width="520"
              height="240"
              viewBox="0 0 520 240"
              fill="none"
              role="img"
              aria-label="Geometric H+ studio emblem on an architectural grid"
            >
              <rect x="16" y="16" width="488" height="208" rx="8" fill="#FFFFFF" stroke="#D8D6CF" strokeWidth="1.5" />
              <line x1="16" y1="120" x2="504" y2="120" stroke="#E8E6DF" strokeWidth="1.5" />
              <line x1="260" y1="16" x2="260" y2="224" stroke="#E8E6DF" strokeWidth="1.5" />
              <path d="M188 76v88M236 76v88M188 120h48" stroke="#17191B" strokeWidth="6" strokeLinecap="square" />
              <path d="M300 88v64M268 120h64" stroke="#E4775E" strokeWidth="6" strokeLinecap="square" />
            </svg>
          </div>
          <ul className="rows enquiry-points">
            <li>
              <span className="rows__name">Digital products</span>
              <span className="rows__value">Discovery, UX, and build</span>
            </li>
            <li>
              <span className="rows__name">Engineering</span>
              <span className="rows__value">Architecture and systems</span>
            </li>
            <li>
              <span className="rows__name">Prototyping</span>
              <span className="rows__value">Experiments and ventures</span>
            </li>
          </ul>
        </div>
        <div className="span-5 start-8 enquiry-panel">
          <div className="frame enquiry-panel__head" data-visual="">
            <svg
              width="420"
              height="112"
              viewBox="0 0 420 112"
              fill="none"
              role="img"
              aria-label="Studio enquiry card header"
            >
              <rect x="0" y="0" width="420" height="112" rx="6" fill="#17191B" />
              <circle cx="36" cy="56" r="12" fill="#E4775E" />
              <rect x="64" y="42" width="176" height="14" rx="2" fill="#F0EEE8" />
              <rect x="64" y="64" width="112" height="10" rx="2" fill="#959593" />
              <rect x="316" y="44" width="76" height="24" rx="4" fill="#AEB9A5" />
            </svg>
          </div>
          <form
            className="form"
            action="mailto:hello@humanplus.example"
            method="post"
            encType="text/plain"
            data-endpoint=""
            data-sent="Your message is in. We reply within two business days."
            noValidate
          >
            <div className="field">
              <label htmlFor="f-name">Name</label>
              <input
                id="f-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                aria-describedby="f-name-err"
              />
              <p className="field__error" id="f-name-err" hidden>
                Write your name so we know who to reply to.
              </p>
            </div>
            <div className="field">
              <label htmlFor="f-email">Email</label>
              <input
                id="f-email"
                name="email"
                type="email"
                autoComplete="email"
                inputMode="email"
                required
                aria-describedby="f-email-err"
              />
              <p className="field__error" id="f-email-err" hidden>
                Write an email address with an @, like name@example.com.
              </p>
            </div>
            <div className="field">
              <label htmlFor="f-topic">Project focus</label>
              <input
                id="f-topic"
                name="topic"
                type="text"
                autoComplete="off"
                required
                aria-describedby="f-topic-err"
              />
              <p className="field__error" id="f-topic-err" hidden>
                Write a short note on what you want to build or explore.
              </p>
            </div>
            <div className="btn-row">
              <button className="btn btn--primary" type="submit">
                Start a conversation
              </button>
            </div>
            <p className="form__status" role="status" data-form-status=""></p>
            <p className="t-small muted">We reply within two business days.</p>
          </form>
        </div>
      </div>
    </section>
  );
}
