import Image from "next/image";
import Link from "next/link";
import Plot from "./plot";
import Experience from "./experience";
import { Arrow, GeneralContact, SelectedWork } from "./shared";
import { services } from "./services";
import { site, origin, pageMetadata } from "./site";
import Philosophy from "./philosophy";

export const metadata = pageMetadata(
  "/",
  `${site.name} — Software Engineering, Data Science & AI`,
  `Work directly with ${site.founder} in the UK to automate complex workflows with AI, build software products and answer business questions with machine learning.`,
);

const organisationId = `${origin}/#organisation`;
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": organisationId,
      name: site.name,
      url: `${origin}/`,
      logo: `${origin}/brand/logo.svg`,
      email: site.contacts.general,
      sameAs: [site.companyLinkedIn],
      founder: {
        "@type": "Person",
        name: site.founder,
        url: site.profiles.portfolio?.href,
        sameAs: site.profiles.linkedin?.href,
      },
    },
    {
      "@type": "WebSite",
      "@id": `${origin}/#website`,
      url: `${origin}/`,
      name: site.name,
      inLanguage: "en-GB",
      publisher: { "@id": organisationId },
    },
  ],
};

const productLinks = site.products;
const products = {
  checklist: {
    skills: "Web applications · Data modelling",
    ...productLinks.checklist,
    description:
      "Track your Pokémon card collection by species and see which gaps are left in your National Pokédex.",
    preview: (
      <div className="preview dex">
        <div className="tracker">
          <div className="flex items-center gap-[.65em]">
            <Image src="/checklist.png" width={48} height={48} alt="" />
            National Pokédex
          </div>
          <div className="progress" /> <small>684 / 1,025 collected</small>
          {["Bulbasaur", "Ivysaur", "Venusaur"].map((name, i) => (
            <div className="species" key={name}>
              #00{i + 1} <strong>{name}</strong>
              <span>{i !== 1 && "✓"}</span>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  toon: {
    skills: "Generative AI · Image processing",
    ...productLinks.toon,
    description:
      "Turn a selfie, family photo or pet portrait into a cartoon. Choose an illustration style and let AI redraw the scene.",
    preview: (
      <div className="preview toon">
        {["photo", "cartoon"].map((name) => (
          <Image
            key={name}
            width={600}
            height={400}
            src={`/${name}.webp`}
            sizes="(min-width:768px) 24vw, 45vw"
            alt=""
          />
        ))}
      </div>
    ),
  },
  globe: {
    skills: "Data integration · Search",
    ...productLinks.globe,
    previewDescription: "Example: titles available in both the USA and the UK.",
    description:
      "Find films and shows you can watch together across borders by comparing Netflix and Disney+ catalogues in two countries.",
    preview: (
      <div className="preview globe">
        <span>USA</span>
        <span>UK</span>
        <i />
      </div>
    ),
  },
  receipt: {
    skills: "Automation · Integrations · Printing",
    ...productLinks.receipt,
    description:
      "Print your calendar, weather, inbox highlights and a puzzle on one small receipt to read over morning coffee.",
    preview: (
      <div className="preview daily">
        <div className="paper">
          <b>THE DAILY RECEIPT</b>
          <p>MONDAY &nbsp; / &nbsp; LONDON</p>
          <div>☀ &nbsp; Sunny &nbsp; 18°C</div>
          <div>
            09:00 &nbsp; Team catch-up
            <br />
            12:30 &nbsp; Lunch with Alex
          </div>
          <i />
        </div>
      </div>
    ),
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <div className="hero wrap">
        <div className="relative z-10">
          <div className="label">
            <i />
            UK · Software, AI &amp; data science
          </div>
          <h1>
            Engineering
            <br />
            with <em>foresight.</em>
          </h1>
          <p>
            We build software products, automate complex workflows with AI and
            develop machine learning models that help businesses make better
            decisions.
          </p>
          <div className="actions flex items-center">
            <Link className="button" href="/consulting#contact">
              Discuss a project <Arrow />
            </Link>
            <a href="#products">
              Explore our products <Arrow direction="down" />
            </a>
          </div>
        </div>
        <Plot />
      </div>
      <Experience />
      <section id="consulting" className="wrap split">
        <div>
          <h2>
            What we do<em>.</em>
          </h2>
          <p>
            Work directly with Adam to pinpoint the problem and build a solution
            your team can use.
          </p>
          <Link href="/consulting" className="text-link mt-6">
            Explore services <Arrow />
          </Link>
        </div>
        <div>
          {services.map(({ title, summary, slug }, i) => (
            <div className="service" key={slug}>
              <span aria-hidden="true">0{i + 1}</span>
              <div>
                <h3>
                  <Link href={`/consulting/${slug}`}>
                    {title} <Arrow />
                  </Link>
                </h3>
                <p>{summary}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <SelectedWork />
      <section id="products" className="wrap">
        <h2>
          Products we’ve built<em>.</em>
        </h2>
        <div className="grid md:grid-cols-2 gap-x-7 gap-y-12">
          {[
            products.globe,
            products.toon,
            products.receipt,
            products.checklist,
          ].map((product) => (
            <a className="product" href={product.href} key={product.name}>
              <div aria-hidden="true">{product.preview}</div>
              <h3>
                {product.name}
                <Arrow />
              </h3>
              <p>{product.description}</p>
              <div className="label mt-4">{product.skills}</div>
              {product === products.globe && (
                <span className="sr-only">
                  {products.globe.previewDescription}
                </span>
              )}
            </a>
          ))}
        </div>
      </section>
      <Philosophy />
      <section className="wrap split founder">
        <div>
          <h2>
            Meet Adam<em>.</em>
          </h2>
          <div className="flex items-center gap-6 mt-8">
            <div className="portrait portrait-avatar">
              <Image src="/adam-jaamour.webp" width={96} height={96} alt="" />
            </div>
            <div>
              {site.founder}
              <div className="label mt-1">Founder</div>
            </div>
          </div>
        </div>
        <div className="space-y-6">
          <blockquote>
            <span>“My</span> favourite part of a project is when someone walks me through how
            they do something today. That’s usually when I spot the question we
            need to answer, or the step we could cut out entirely. I’ll work
            with you from that first conversation through to delivery.”
          </blockquote>
          <Link className="text-link" href="/about">
            My background and approach <Arrow />
          </Link>
        </div>
      </section>
      <GeneralContact />
    </>
  );
}
