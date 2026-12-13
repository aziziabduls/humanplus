import React from "react";

interface BrandMarkProps {
  inverted?: boolean;
}

/**
 * Temporary geometric approximation of the H+ symbol and HUMAN PLUS wordmark.
 * Isolated here so the official vector asset can replace it without layout changes.
 */
export function BrandMark({ inverted = false }: BrandMarkProps) {
  const strokeMain = inverted ? "#F0EEE8" : "#17191B";
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "10px",
        letterSpacing: "-0.02em",
      }}
    >
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M4 5.5v13M10.5 5.5v13M4 12h6.5"
          stroke={strokeMain}
          strokeWidth="2.1"
          strokeLinecap="square"
        />
        <path
          d="M17 8v8M13 12h8"
          stroke="#E4775E"
          strokeWidth="2.1"
          strokeLinecap="square"
        />
      </svg>
      <span style={{ fontWeight: 600, fontSize: "17px", letterSpacing: "0.02em" }}>
        HUMAN PLUS
      </span>
    </span>
  );
}
