"use client";

import { useState } from "react";
import { A_PATH, SHIELD_PATH } from "./Icons";

// The app's emergency types and their colours (AtlasColors.type*).
const TYPES = [
  { label: "Medical", color: "#E00020" },
  { label: "Fire", color: "#EA580C" },
  { label: "Burglary", color: "#1E293B" },
  { label: "Domestic violence", color: "#7C3AED" },
  { label: "Other", color: "#D97706" },
];

/** Picking a type updates a sample of the real push notification text. */
export default function TypePicker() {
  const [picked, setPicked] = useState(0);
  const type = TYPES[picked];
  return (
    <div className="card type-picker">
      <div className="tp-copy">
        <h3>Pick an emergency type</h3>
        <p>Your circle knows what is happening before they open the app.</p>
        <div className="chips" role="group" aria-label="Emergency type">
          {TYPES.map((t, i) => (
            <button
              key={t.label}
              type="button"
              className="chip"
              style={{ "--c": t.color } as React.CSSProperties}
              aria-pressed={i === picked}
              onClick={() => setPicked(i)}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>
      <div className="notif ping" key={picked} aria-live="polite">
        <span className="notif-icon">
          <svg width="24" height="26" viewBox="0 0 100 110" aria-hidden="true">
            <path d={SHIELD_PATH} fill="#FFFFFF" />
            <path d={A_PATH} fill="#E00020" fillRule="evenodd" />
          </svg>
        </span>
        <div>
          <div className="row-between notif-meta">
            <span>Aarma</span>
            <span>now</span>
          </div>
          <b>Fatou</b>
          <p>
            <i className="type-dot" style={{ background: type.color }} />
            Emergency alert: {type.label} · Serrekunda · 4:48 PM
          </p>
        </div>
      </div>
    </div>
  );
}
