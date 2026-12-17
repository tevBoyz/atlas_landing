"use client";

import { useState } from "react";

// The app's shareable fields (Emergency Information), with sample values.
const FIELDS = [
  { label: "Blood Type", value: "O+", on: true },
  { label: "Allergies", value: "Penicillin", on: true },
  { label: "Medical Conditions", value: "Asthma", on: false },
  { label: "Designated Emergency Contact", value: "Isatou (sister)", on: true },
  { label: "Phone number", value: "+220 87 123 456", on: false },
];

/** Each switch adds or removes a line on "What Responders See". */
export default function PrivacySwitches() {
  const [on, setOn] = useState(FIELDS.map((f) => f.on));
  const shown = FIELDS.filter((_, i) => on[i]);
  return (
    <div className="share-demo">
      <div className="switches">
        <span className="switch-head">Share during incident</span>
        {FIELDS.map((f, i) => (
          <button
            key={f.label}
            type="button"
            className="sw"
            role="switch"
            aria-checked={on[i]}
            onClick={() => setOn(on.map((v, j) => (j === i ? !v : v)))}
          >
            {f.label}
            <i />
          </button>
        ))}
        <p className="hint">Turn a switch on to include that value. Live location is shared only while an alert is active.</p>
      </div>
      <div className="preview" aria-live="polite">
        <b>What Responders See</b>
        {shown.length === 0 && <p className="muted">Only your name, alert type and live location.</p>}
        <dl>
          {shown.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
