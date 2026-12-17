// The app's screens, drawn in HTML/CSS and scaled down. They match the real
// app (checked against the phone and mobile/lib); names and places are made up.
// When the app's screens change, update these too.
import { Bell, Check, Menu, Person, Shield } from "./Icons";

function TopBar({ back = false }: { back?: boolean }) {
  if (back) {
    return (
      <div className="app-top">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#171717" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M15 5l-7 7 7 7" />
        </svg>
        <span className="mark sm">
          <Shield size={13} />
          AARMA
        </span>
        <span style={{ width: 14 }} />
      </div>
    );
  }
  return (
    <div className="app-top">
      <Menu />
      <span className="mark">
        <Shield size={15} />
        AARMA
      </span>
      <Bell />
    </div>
  );
}

/** Home screen with the SOS card. */
export function HomePhone() {
  return (
    <div className="phone phone-a" aria-hidden="true">
      <div className="screen">
        <TopBar />
        <span className="hello">Hello, Fatou</span>
        <span className="sub">How are you today?</span>
        <div className="sos-card">
          <span className="need">Need Help?</span>
          <div className="sos-ring pulse">
            <div>
              <div className="sos">SOS</div>
            </div>
          </div>
          <span className="tap">
            Tap to Alert
            <br />
            Your Safety Circle
          </span>
        </div>
        <div className="app-card">
          <b>Your Safety Circle</b>
          <div className="row-between">
            <span className="avatars">
              {[0, 1, 2].map((i) => (
                <i key={i}>
                  <Person size={14} />
                </i>
              ))}
            </span>
            <span className="muted-s">3 members ›</span>
          </div>
        </div>
        <div className="app-card row-between">
          <span>
            <b>Recent Activity</b>
            <span className="muted-s block">No recent alerts</span>
          </span>
          <span className="ok-dot">
            <Check size={11} />
          </span>
        </div>
        <div className="tabbar">
          <span className="on">
            <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 11l9-7 9 7v9h-6v-6H9v6H3z" fill="#E00020" />
            </svg>
            Home
          </span>
          <span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#667085" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="M3 12h4l2-3 3 6 2-3h7" />
            </svg>
            Activity
          </span>
          <span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#667085" strokeWidth="2" aria-hidden="true">
              <circle cx="8" cy="9" r="3" />
              <circle cx="16" cy="9" r="3" />
              <path d="M2 19c.5-3 3-4.5 6-4.5s5.5 1.5 6 4.5M14 14.6c.6-.1 1.3-.1 2-.1 3 0 5.5 1.5 6 4.5" />
            </svg>
            Safety Circle
          </span>
          <span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#667085" strokeWidth="2" aria-hidden="true">
              <circle cx="12" cy="12" r="3" />
              <path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" />
            </svg>
            Settings
          </span>
        </div>
      </div>
    </div>
  );
}

/** A Safety Circle member receiving the alert (incident details). */
export function MemberAlertPhone() {
  return (
    <div className="phone phone-b" aria-hidden="true">
      <div className="screen">
        <TopBar back />
        <span className="who">Fatou</span>
        <span className="state">Active</span>
        <div className="actions">
          <span>
            <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="#E00020" d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z" />
            </svg>
            Call
          </span>
          <span>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#E00020" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 2l7 19-7-4-7 4z" />
            </svg>
            Navigate
          </span>
          <span>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#E00020" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
              <path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9" />
            </svg>
            Emergency
          </span>
        </div>
        <div className="swipe">
          <i>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
              <path d="M9 6l6 6-6 6" />
            </svg>
          </i>
          <span>Swipe to acknowledge</span>
        </div>
        <div className="detail">
          <small>Type</small>
          <b>Medical</b>
        </div>
        <div className="detail map-card">
          <div className="row-between">
            <small>Location</small>
            <small className="green">Active</small>
          </div>
          <div className="map">
            <svg viewBox="0 0 214 96" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 28H214M0 70H214M58 0V96M150 0V96" stroke="#FFFFFF" strokeWidth="8" />
              <path d="M0 88L214 8" stroke="#FFFFFF" strokeWidth="12" />
            </svg>
            <svg className="pin" width="24" height="30" viewBox="0 0 24 30" aria-hidden="true">
              <path d="M12 1C6 1 2 5.5 2 11c0 7.5 10 18 10 18s10-10.5 10-18C22 5.5 18 1 12 1z" fill="#E00020" />
              <circle cx="12" cy="11" r="4" fill="#FFFFFF" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

const RESPONDERS = [
  { name: "Lamin", status: "Responding", cls: "b-resp", note: "4:50 PM" },
  { name: "Awa", status: "Acknowledged", cls: "b-ack", note: "4:49 PM" },
  { name: "Ousman", status: "No response", cls: "", note: "Delivered" },
];

/** The sender's "Alert Sent!" screen with the Responders card. */
export function AlertSentPhone() {
  return (
    <div className="phone phone-c" role="img" aria-label="The Alert Sent screen, showing which members are responding">
      <div className="screen">
        <TopBar />
        <div className="sent">
          <b>Alert Sent!</b>
          <span>Your Safety Circle has been notified and is on the way.</span>
        </div>
        <div className="app-card responders">
          <small>Responders</small>
          {RESPONDERS.map((r) => (
            <div className="resp" key={r.name}>
              <i>
                <Person size={16} />
              </i>
              <span>
                <b>{r.name}</b>
                <span className={`badge ${r.cls}`}>{r.status}</span>
                <small>{r.note}</small>
              </span>
            </div>
          ))}
        </div>
        <span className="safe-btn">I&rsquo;m Safe Now</span>
      </div>
    </div>
  );
}
