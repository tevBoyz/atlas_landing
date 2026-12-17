"use client";

import { useEffect, useRef, useState } from "react";
import { Person } from "./Icons";

type Status = "ready" | "delivered" | "ack" | "resp" | "none";

const STATUS: Record<Status, { label: string; cls: string }> = {
  ready: { label: "Ready", cls: "" },
  delivered: { label: "Delivered", cls: "" },
  ack: { label: "Acknowledged", cls: "b-ack" },
  resp: { label: "Responding", cls: "b-resp" },
  none: { label: "No response", cls: "" },
};

// Each member's status at steps 0–4.
const MEMBERS: { name: string; left: string; top: string; plan: Status[] }[] = [
  { name: "Lamin", left: "50%", top: "12%", plan: ["ready", "delivered", "ack", "resp", "resp"] },
  { name: "Awa", left: "83%", top: "69%", plan: ["ready", "delivered", "ack", "ack", "ack"] },
  { name: "Ousman", left: "17%", top: "69%", plan: ["ready", "delivered", "delivered", "none", "none"] },
];

const EVENTS = [
  ["4:48 PM", "Alert sent to 3 members with Fatou\u2019s location"],
  ["4:49 PM", "Lamin and Awa acknowledged"],
  ["4:50 PM", "Lamin is responding"],
  ["4:52 PM", "Update from Lamin: Help is here"],
] as const;

/** "Try it": Fatou's alert travels around her Safety Circle. No alert is sent. */
export default function TryItDemo() {
  const [step, setStep] = useState(0);
  const timers = useRef<number[]>([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  function start() {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStep(4);
      return;
    }
    setStep(1);
    [2, 3, 4].forEach((n, i) => {
      timers.current.push(window.setTimeout(() => setStep(n), 1400 * (i + 1)));
    });
  }

  const label = step === 0 ? "Tap SOS" : step < 4 ? "Alert in progress\u2026" : "Play again";

  return (
    <div className="wrap two-col reveal">
      <div className="col-text">
        <span className="eyebrow">Try it</span>
        <h2>The first minute after you tap SOS</h2>
        <p className="body-l">
          Tap the button and watch Fatou&rsquo;s alert reach her Safety Circle. Every acknowledgement and
          every update comes back to her phone.
        </p>
        <div className="try-controls">
          <button type="button" className="btn btn-red btn-lg" onClick={start}>
            {label}
          </button>
          <span className="muted">A demonstration. No alert is sent.</span>
        </div>
        <div className="timeline" aria-live="polite">
          <b>Activity Timeline</b>
          <ol>
            {step === 0 && <li className="empty">Nothing yet. Tap the button to start.</li>}
            {EVENTS.slice(0, step)
              .slice()
              .reverse()
              .map(([time, text]) => (
                <li key={time}>
                  <time>{time}</time>
                  {text}
                </li>
              ))}
          </ol>
        </div>
      </div>
      <div className="col-visual">
        <div className="circle-demo" data-step={step}>
          <svg className="links" viewBox="0 0 100 100" aria-hidden="true">
            <circle cx="50" cy="50" r="38" fill="none" stroke="#F5C2CB" strokeWidth=".5" strokeDasharray="1.5 1.5" />
            <line x1="50" y1="50" x2="50" y2="12" />
            <line x1="50" y1="50" x2="83" y2="69" />
            <line x1="50" y1="50" x2="17" y2="69" />
          </svg>
          <div className="center">
            <div className="sos-dot">SOS</div>
            <span>Fatou</span>
          </div>
          {MEMBERS.map((m) => {
            const s = STATUS[m.plan[step]];
            return (
              <div className="node" key={m.name} style={{ left: m.left, top: m.top }}>
                <i>
                  <Person size={20} />
                </i>
                <b>{m.name}</b>
                <span key={s.label} className={`badge ${s.cls} ${step > 0 ? "bump-in" : ""}`}>
                  {s.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
