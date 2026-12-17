import { CtaButtons, Footer, Header, StoreButtons } from "@/components/Chrome";
import { Check } from "@/components/Icons";
import { AlertSentPhone, HomePhone, MemberAlertPhone } from "@/components/Phones";
import PrivacySwitches from "@/components/PrivacySwitches";
import TryItDemo from "@/components/TryItDemo";
import TypePicker from "@/components/TypePicker";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

const FAQS = [
  ["Who receives my alert?", "Only the members of your Safety Circle, up to 5 people who accepted your invitation."],
  ["Does Aarma call emergency services for me?", "No. Aarma alerts your circle, and gives you and them one tap to call Ambulance 116, Police 117 or Fire and Rescue 119."],
  ["Can I be in more than one circle?", "Yes. You have your own Safety Circle, and you can join the circles of people who invite you."],
  ["Does Aarma share my location all the time?", "No. Your live location is shared with your circle only while an alert is active, and sharing stops when you mark yourself safe."],
  // Pricing question: add once the answer is confirmed (README, "Before launch").
] as const;

const FEATURES = [
  { title: "Live location during an alert", text: "Your circle follows your location while the alert is active. Sharing stops when you are safe.", icon: <><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></> },
  { title: "Emergency information", text: "Blood type, allergies, medical conditions and an emergency contact, shared only if you switch them on.", icon: <><path d="M12 7v10M7 12h10" /><rect x="3" y="3" width="18" height="18" rx="4" /></> },
  { title: "Know who is responding", text: "See who has seen your alert, who acknowledged it and who is on the way, with a timeline of every update.", icon: <><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5" /><path d="M16 5.5a3.2 3.2 0 0 1 0 6M18 14.7c1.8.7 3 2.5 3.5 5.3" /></> },
  { title: "Emergency services, one tap away", text: "Call Ambulance 116, Police 117 or Fire and Rescue 119 straight from the alert.", icon: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" /> },
  { title: "Made for weak connections", text: "Aarma keeps trying when the signal drops and tells you clearly if your alert could not be confirmed.", icon: <><path d="M2 9a15 15 0 0 1 20 0M5.5 12.5a10 10 0 0 1 13 0M9 16a5 5 0 0 1 6 0" /><circle cx="12" cy="19.5" r="1" /></> },
  { title: "Test alerts", text: "Send a quiet test to check that everyone in your circle receives Aarma alerts, before you ever need them.", icon: <><path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8" /><path d="M10 20a2 2 0 0 0 4 0" /></> },
];

// Structured data for search engines: the app, the site and the FAQ.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "MobileApplication",
      name: SITE_NAME,
      description: SITE_DESCRIPTION,
      operatingSystem: "Android, iOS",
      applicationCategory: "LifestyleApplication",
      url: SITE_URL,
      areaServed: { "@type": "Country", name: "The Gambia" },
    },
    { "@type": "WebSite", name: SITE_NAME, url: SITE_URL },
    {
      "@type": "FAQPage",
      mainEntity: FAQS.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Header />
      <main id="main">
        {/* HERO */}
        <section id="top" className="hero">
          <div className="wrap hero-row">
            <div className="hero-copy">
              <span className="pill">Community safety app for The Gambia</span>
              <h1>One tap, and the people you trust are on their way.</h1>
              <p className="lead">
                Aarma connects you with the people who can help, when it matters most. Send an alert to your Safety
                Circle with your location and the information responders need.
              </p>
              <StoreButtons />
              <ul className="ticks">
                <li><Check />Location shared only during an alert</li>
                <li><Check />You choose what responders see</li>
              </ul>
            </div>
            <div className="hero-phones" role="img" aria-label="Aarma app screens: your home screen, and a Safety Circle member receiving your alert">
              <div className="rings" aria-hidden="true"><div><div /></div></div>
              <HomePhone />
              <MemberAlertPhone />
            </div>
          </div>
        </section>

        {/* TRY IT */}
        <section id="try" className="try">
          <TryItDemo />
        </section>

        {/* HOW IT WORKS */}
        <section id="how" className="band">
          <div className="wrap stack-48 reveal">
            <div className="head">
              <span className="eyebrow">How it works</span>
              <h2>Help in three steps</h2>
            </div>
            <ol className="steps">
              <li className="card"><span className="num">1</span><h3>Build your Safety Circle</h3><p>Invite up to 5 people you trust: family, neighbours, friends. They accept your invitation in the app.</p></li>
              <li className="card"><span className="num">2</span><h3>Tap to alert</h3><p>Choose what is happening: Medical, Fire, Burglary, Domestic Violence or Other. Your circle is alerted at once.</p></li>
              <li className="card"><span className="num">3</span><h3>See who is coming</h3><p>They see where you are and what you chose to share. You see who has seen your alert and who is responding.</p></li>
            </ol>
            <TypePicker />
          </div>
        </section>

        {/* FEATURES */}
        <section id="features">
          <div className="wrap two-col features reveal">
            <div className="col-visual">
              <AlertSentPhone />
            </div>
            <div className="col-text stack-32">
              <div className="head">
                <span className="eyebrow">Features</span>
                <h2>Built for the moments that matter</h2>
              </div>
              <div className="feature-grid">
                {FEATURES.map((f) => (
                  <div className="feature" key={f.title}>
                    <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true">{f.icon}</svg>
                    <h3>{f.title}</h3>
                    <p>{f.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* PRIVACY */}
        <section id="privacy" className="dark">
          <div className="wrap two-col reveal">
            <div className="col-text narrow">
              <span className="eyebrow eyebrow-light">Privacy</span>
              <h2>You decide what is shared</h2>
              <p className="body-l">Aarma is about trust. Only the people in your Safety Circle are alerted, and only with the details you choose.</p>
            </div>
            <PrivacySwitches />
          </div>
        </section>

        {/* FAQ */}
        <section id="faq">
          <div className="wrap two-col faq reveal">
            <div className="col-text narrow">
              <span className="eyebrow">FAQ</span>
              <h2>Questions</h2>
            </div>
            <div className="faq-list">
              {FAQS.map(([q, a], i) => (
                <details key={q} open={i === 0}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* DOWNLOAD */}
        <section id="download" className="download">
          <div className="wrap">
            <div className="cta reveal">
              <div>
                <h2>Set up your Safety Circle today</h2>
                <p>Coming soon for iPhone and Android. Setting up takes a few minutes, and it could matter most on the day you need it.</p>
              </div>
              <CtaButtons />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
