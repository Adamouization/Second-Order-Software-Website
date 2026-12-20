import type { Metadata } from "next";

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

export function pageMetadata(title: string, description: string): Metadata {
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      siteName: site.name,
      type: "website",
      locale: "en_GB",
    },
  };
}
