import type { Metadata } from "next";
import { services } from "./services";

type WebLink = `https://${string}`;
type Profile = { name: string; href: WebLink };
type Product = "checklist" | "toon" | "globe" | "receipt";
type Business = {
  name: string;
  domain: string;
  founder: string;
  operator: string;
  status: string;
  publicAddress?: string;
  registrationNumber?: string;
  vatNumber?: string;
  contacts: Record<"general" | "consulting", `${string}@${string}`>;
  companyLinkedIn: WebLink;
  profiles: Partial<Record<"portfolio" | "linkedin" | "github", Profile>>;
  products: Record<Product, Profile>;
};

// Everything here is public. Only supply verified business details.
const domain = "secondorder.software";
const founder = "Adam Jaamour";
export const site: Business = {
  name: "Second Order Software",
  domain,
  founder,
  operator: founder,
  status: "UK sole trader",
  contacts: {
    general: `hello@${domain}`,
    consulting: `work@${domain}`,
  },
  companyLinkedIn: "https://www.linkedin.com/company/second-order-software",
  profiles: {
    portfolio: { name: "Adam’s portfolio", href: "https://adam.jaamour.com/" },
    linkedin: {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/adamjaamour/",
    },
  },
  products: {
    checklist: {
      name: "Pokédex Checklist",
      href: "https://www.pokedexchecklist.com/",
    },
    toon: { name: "ToonStyle", href: "https://www.toonstyleai.app/" },
    globe: { name: "GlobeFlix", href: "https://www.globeflix.app/" },
    receipt: {
      name: "The Daily Receipt",
      href: "https://www.thedailyreceipt.com/",
    },
  },
};

export const origin = `https://${site.domain}`;
export const routes = [
  "/",
  "/about",
  "/consulting",
  ...services.flatMap(
    ({ slug }) => [`/consulting/${slug}`, `/work/${slug}`] as const,
  ),
  "/legal",
  "/privacy",
  "/terms",
] as const;
export type Route = (typeof routes)[number];

export function pageMetadata(
  path: Route,
  title: string,
  description: string,
): Metadata {
  const url = new URL(path, origin).href;
  const image = {
    url: `${origin}/brand/og-image.png`,
    width: 1200,
    height: 630,
    alt: `${site.name} — Engineering with foresight.`,
  };
  return {
    title,
    description,
    alternates: { canonical: url },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
    openGraph: {
      url,
      images: [image],
      title,
      description,
      siteName: site.name,
      type: "website",
      locale: "en_GB",
    },
  };
}
