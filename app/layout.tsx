import type { Metadata } from "next";
import Link from "next/link";
import { Arrow, productLinks } from "./shared";
import "@fontsource-variable/inter";
import "./globals.css";

const title = "Second Order Software — Independent UK Software Studio";
const description =
  "Explore products by Adam Jaamour and work with Second Order Software on software engineering, data, AI and automation.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", locale: "en_GB" },
};

const email = "hello@secondorder.software";
const sections = ["Products", "Consulting", "Philosophy"];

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
      Second Order Software
    </Link>
  );
}

function Footer() {
  return (
    <footer className="wrap">
      <div className="foot-grid">
        <div>
          <Brand />
        </div>
        <div>
          <h2 className="label">Products</h2>
          {Object.values(productLinks).map(({ name, href }) => (
            <a href={href} key={href}>
              {name}
              <Arrow />
            </a>
          ))}
        </div>
        <div>
          <h2 className="label">Studio</h2>
          <Link href="/about">About us</Link>
          <Link href="/#consulting">Consulting</Link>
          <Link href="/#philosophy">Philosophy</Link>
          <a href="#contact">Contact</a>
        </div>
        <div>
          <h2 className="label">Legal</h2>
          <small>
            Second Order Software is the trading name of Adam Jaamour, UK sole
            trader.
          </small>
        </div>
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
            {sections.map((section) => (
              <Link key={section} href={`/#${section.toLowerCase()}`}>
                {section}
              </Link>
            ))}
            <Link href="/about">About us</Link>
            <a href="#contact">
              Contact <Arrow />
            </a>
          </nav>
        </header>
        <main id="main">
          {children}
          <section id="contact">
            <div className="wrap">
              <h2>Work with us.</h2>
              <p>
                What’s slowing your team down? Tell us what you’ve tried and
                what you’d like to change.
              </p>
              <a href={`mailto:${email}`}>
                {email}
                <Arrow />
              </a>
            </div>
          </section>
        </main>
        <Footer />
      </body>
    </html>
  );
}
