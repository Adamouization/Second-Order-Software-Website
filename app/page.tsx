import Image from "next/image";
import Plot from "./plot";

const email = "hello@secondorder.software";
const sections = ["Products", "Consulting", "About", "Contact"];

function Arrow({
  direction = "diagonal",
}: {
  direction?: "diagonal" | "down" | "up";
}) {
  return (
    <svg
      className={`arrow ${direction}`}
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <path d="M4 12h16m-7-7 7 7-7 7" />
    </svg>
  );
}

function Brand() {
  return (
    <a className="brand" href="#top">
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
    </a>
  );
}

const products = [
  {
    name: "Pokédex Checklist",
    href: "https://www.pokedexchecklist.com/",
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
    name: "ToonStyle",
    href: "https://www.toonstyleai.app/",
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
    name: "GlobeFlix",
    href: "https://www.globeflix.app/",
    description:
      "Find films and shows you can watch together across borders by comparing Netflix and Disney+ catalogues in two countries.",
    preview: (
      <div className="preview globe">
        <span>London</span>
        <span>Paris</span>
        <i />
      </div>
    ),
  },
  {
    name: "The Daily Receipt",
    href: "https://www.thedailyreceipt.com/",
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
    "Build a web product from the first prototype through launch, or untangle an existing codebase so your team can change it safely.",
  ],
  [
    "Data & AI",
    "Connect your data sources, build predictive models and test AI agents against real examples from your business.",
  ],
  [
    "Automation",
    "Replace repetitive handoffs between tools with workflows that flag exceptions for a person to review.",
  ],
  [
    "Technical advisory",
    "Get an independent review of an architecture, a build-or-buy decision or the risks in a proposed AI project.",
  ],
];

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header id="top" className="wrap flex items-center justify-between">
        <Brand />
        <nav aria-label="Main">
          {sections.map((section) => (
            <a key={section} href={`#${section.toLowerCase()}`}>
              {section}
              {section === "Contact" && <Arrow />}
            </a>
          ))}
        </nav>
      </header>
      <main id="main">
        <div className="hero wrap">
          <div className="relative z-10">
            <div className="label">
              <i />
              Independent software studio
            </div>
            <h1>
              Engineering
              <br />
              with <em>foresight.</em>
            </h1>
            <p>
              We’re a UK studio building our own products and helping teams
              solve problems with software, data and AI.
            </p>
            <div className="actions flex items-center">
              <a className="button" href="#products">
                Explore our products <Arrow direction="down" />
              </a>
              <a href="#contact">
                Work with us <Arrow />
              </a>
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
              </a>
            ))}
          </div>
        </section>
        <section id="consulting" className="wrap split">
          <div>
            <h2>
              Consulting<em>.</em>
            </h2>
            <p>Work directly with the engineer behind our products.</p>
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
        <section id="about" className="wrap split">
          <h2>
            About the studio<em>.</em>
          </h2>
          <div className="space-y-6">
            <h3>What happens next?</h3>
            <p>
              That’s the question behind second-order thinking. Automating a
              task might save an hour today. What happens when the data changes,
              or the person who built it moves on? We design for those moments
              too.
            </p>
            <p>
              Our founder, Adam Jaamour, has worked on aerodynamic simulation
              tools in Formula 1, credit risk models at NewDay and AI agents at
              causaLens.
            </p>
            <a className="text-link" href="https://adam.jaamour.com/">
              Adam’s portfolio <Arrow />
            </a>
          </div>
        </section>
        <section id="contact">
          <div className="wrap">
            <h2>Work with us.</h2>
            <p>Tell Adam what you’re building and where you need help.</p>
            <a href={`mailto:${email}`}>
              {email}
              <Arrow />
            </a>
          </div>
        </section>
      </main>
      <footer className="wrap flex flex-wrap items-center justify-between gap-6">
        <small>
          Second Order Software is the trading name of Adam Jaamour, a UK sole
          trader.
        </small>
        <a href="#top">
          Back to top <Arrow direction="up" />
        </a>
      </footer>
    </>
  );
}
