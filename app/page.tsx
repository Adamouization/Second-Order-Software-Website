import Image from "next/image";
import Link from "next/link";
import Plot from "./plot";
import { Arrow, GeneralContact } from "./shared";
import { site, origin, pageMetadata } from "./site";
import Philosophy from "./philosophy";

export const metadata = pageMetadata(
  "/",
  `${site.name} — Software Engineering, Data Science & AI`,
  `Explore independent software products by ${site.founder} and work with our UK studio on software engineering, predictive models and AI automation.`,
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
const products = [
  {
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
  {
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
  {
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
  {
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
];

const services = [
  [
    "Software engineering",
    "Put a working prototype in front of your users, or make an existing product easier to change with tests around its most fragile features.",
  ],
  [
    "Data & AI",
    "Use past decisions to test a predictive model or AI agent. See which cases it gets right and which still need human judgement.",
  ],
  [
    "Automation",
    "Stop copying records between tools. Automate routine updates and send missing or conflicting details to your team for review.",
  ],
  [
    "Technical advisory",
    "Compare the cost of building a tool with buying one, including integration, support and the time your engineers will spend maintaining it.",
  ],
];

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
            UK software engineering &amp; consulting
          </div>
          <h1>
            Engineering
            <br />
            with <em>foresight.</em>
          </h1>
          <p>
            {site.name} builds its own products and helps teams solve
            problems with software, data and AI.
          </p>
          <div className="actions flex items-center">
            <a className="button" href="#products">
              Explore our products <Arrow direction="down" />
            </a>
            <Link href="/consulting">
              Work with us <Arrow />
            </Link>
          </div>
        </div>
        <Plot />
      </div>
      <section id="products" className="wrap">
        <h2>
          Our products<em>.</em>
        </h2>
        <div className="grid md:grid-cols-2 gap-x-7 gap-y-12">
          {products.map((product) => (
            <a className="product" href={product.href} key={product.name}>
              <div aria-hidden="true">{product.preview}</div>
              <h3>
                {product.name}
                <Arrow />
              </h3>
              <p>{product.description}</p>
              {"previewDescription" in product && (
                <span className="sr-only">{product.previewDescription}</span>
              )}
            </a>
          ))}
        </div>
      </section>
      <section id="consulting" className="wrap split">
        <div>
          <h2>
            Consulting<em>.</em>
          </h2>
          <p>
            Bring Adam a product idea, a slow process or a technical decision
            you need to make.
          </p>
          <Link href="/consulting" className="text-link mt-6">
            Explore consulting <Arrow />
          </Link>
        </div>
        <div>
          {services.map(([title, text], i) => (
            <div className="service" key={title}>
              <span aria-hidden="true">0{i + 1}</span>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <Philosophy />
      <section className="wrap split founder">
        <div>
          <h2>
            About us<em>.</em>
          </h2>
          <div className="flex items-center gap-4 mt-7">
            <Image
              src="/adam-jaamour.webp"
              width={76}
              height={76}
              alt=""
              className="rounded-full"
            />
            <div>
              {site.founder}<div className="label mt-1">Founder</div>
            </div>
          </div>
        </div>
        <div className="space-y-6">
          <p>
            {site.name} was founded by {site.founder}, whose engineering
            experience spans Formula 1, financial services and artificial
            intelligence.
          </p>
          <p>
            From aerodynamic simulation tools at Scuderia Toro Rosso to credit
            risk models at NewDay and AI agents at causaLens, each environment
            has demanded a different approach to solving complex problems.
          </p>
          <p>
            That breadth of experience shapes how we approach every project:
            understanding the wider system, anticipating unintended consequences
            and building solutions that hold up over time.
          </p>
          <Link className="text-link" href="/about">
            Meet Adam <Arrow />
          </Link>
        </div>
      </section>
      <GeneralContact />
    </>
  );
}
