import type { Metadata } from "next";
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

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <body>{children}</body>
    </html>
  );
}
