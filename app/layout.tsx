import type { Metadata } from "next";
import Link from "next/link";
import { Arrow } from "./shared";
import { site, pageMetadata } from "./site";
import TradingDisclosure from "./trading-disclosure";
import CopyrightYear from "./copyright-year";
import { AnalyticsChoices, ManageAnalytics } from "./analytics";
import "@fontsource-variable/inter";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(`https://${site.domain}`),
  ...pageMetadata(
    `${site.name} — Independent UK Software Studio`,
    `Explore products by ${site.founder} and work with ${site.name} on software engineering, data, AI and automation.`,
  ),
};

function Brand() {
  return (
    <Link className="brand" href="/">
      <svg
        aria-hidden="true"
        width="42"
        height="40"
        viewBox="0 0 44 40"
        fill="none"
        stroke="var(--blue)"
        strokeWidth="4"
        strokeLinejoin="round"
      >
        <path d="M7 7C24 0 27 19 20 31C14 42 -1 37 4 24C7 16 17 14 22 21M29 8C29 1 42 2 39 10L29 19H41" />
      </svg>
      {site.name}
    </Link>
  );
}

function Footer() {
  const email = site.contacts.general;
  return (
    <footer className="wrap">
      <div className="foot-grid">
        <div>
          <Brand />
          <small>
            © <CopyrightYear serverYear={new Date().getFullYear()} /> {site.name}
          </small>
        </div>
        <div>
          <h2 className="label">Products</h2>
          {Object.values(site.products).map(({ name, href }) => (
            <a href={href} key={href}>
              {name}
              <Arrow />
            </a>
          ))}
        </div>
        <div>
          <h2 className="label">Studio</h2>
          <Link href="/about">About us</Link>
          <Link href="/consulting">Consulting</Link>
          <Link href="/#philosophy">Philosophy</Link>
          <a href="#contact">Contact</a>
        </div>
        <div>
          <h2 className="label">Legal</h2>
          <Link href="/legal">Business information</Link>
          <Link href="/privacy">Privacy notice</Link>
          <Link href="/terms">Website terms</Link>
          <ManageAnalytics />
        </div>
      </div>
      <div className="mb-5">
        <TradingDisclosure />
      </div>
      <div className="foot-base flex justify-between items-center">
        <a href={`mailto:${email}`}>{email}</a>
        <a href="#top">
          Back to top <Arrow direction="up" />
        </a>
      </div>
    </footer>
  );
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" data-scroll-behavior="smooth">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <header id="top" className="wrap flex items-center justify-between">
          <Brand />
          <nav aria-label="Main">
            <Link href="/#products">Products</Link>
            <Link href="/consulting">Consulting</Link>
            <Link href="/#philosophy">Philosophy</Link>
            <Link href="/about">About us</Link>
            <a href="#contact">
              Contact <Arrow />
            </a>
          </nav>
        </header>
        <AnalyticsChoices />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
