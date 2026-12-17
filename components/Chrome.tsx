// Header, footer and store buttons, shared by every page.
import Link from "next/link";
import { APP_STORE_URL, GOOGLE_PLAY_URL } from "@/lib/site";
import { Apple, Play, Shield } from "./Icons";

export function Header({ home = true }: { home?: boolean }) {
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" href="/" aria-label="Aarma home">
          <Shield size={30} />
          <span>Aarma</span>
        </Link>
        {home && (
          <nav className="main-nav" aria-label="Main">
            <a href="#how">How it works</a>
            <a href="#faq">FAQ</a>
            <a className="btn btn-red btn-sm" href="#download">
              Download
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-row">
        <span className="foot-brand">
          <Shield size={20} />© {new Date().getFullYear()} Aarma. Stay safe, stay connected.
        </span>
        <nav aria-label="Footer">
          <Link href="/#try">Try it</Link>
          <Link href="/#features">Features</Link>
          <Link href="/#privacy">Your privacy</Link>
          <Link href="/privacy/">Privacy policy</Link>
          <Link href="/terms/">Terms</Link>
          {/* Contact: add <a href="mailto:...">Contact</a> once the address is known. */}
        </nav>
      </div>
    </footer>
  );
}

/** App Store and Google Play buttons. Say "Coming soon" until the links exist (lib/site.ts). */
export function StoreButtons() {
  return (
    <div className="stores">
      <a className="store" href={APP_STORE_URL || "#download"} aria-label={APP_STORE_URL ? "Download on the App Store" : "App Store, coming soon"}>
        <Apple />
        <span>
          <small>{APP_STORE_URL ? "Download on the" : "Coming soon to the"}</small>
          <b>App Store</b>
        </span>
      </a>
      <a className="store" href={GOOGLE_PLAY_URL || "#download"} aria-label={GOOGLE_PLAY_URL ? "Get it on Google Play" : "Google Play, coming soon"}>
        <Play />
        <span>
          <small>{GOOGLE_PLAY_URL ? "Get it on" : "Coming soon to"}</small>
          <b>Google Play</b>
        </span>
      </a>
    </div>
  );
}

export function CtaButtons() {
  return (
    <div className="cta-buttons">
      <a className="btn btn-white" href={APP_STORE_URL || "#download"} aria-label={APP_STORE_URL ? "Download on the App Store" : "App Store, coming soon"}>
        {APP_STORE_URL ? "App Store" : "App Store · Soon"}
      </a>
      <a className="btn btn-dark" href={GOOGLE_PLAY_URL || "#download"} aria-label={GOOGLE_PLAY_URL ? "Get it on Google Play" : "Google Play, coming soon"}>
        {GOOGLE_PLAY_URL ? "Google Play" : "Google Play · Soon"}
      </a>
    </div>
  );
}

/** Simple text page (privacy, terms, 404). */
export function TextPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <>
      <Header home={false} />
      <main id="main">
        <section>
          <div className="wrap col-text text-page">
            <h1>{title}</h1>
            {children}
            <p>
              <Link className="btn btn-red" href="/">
                Back to the home page
              </Link>
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
