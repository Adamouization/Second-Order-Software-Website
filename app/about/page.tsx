import Image from "next/image";
import Link from "next/link";
import { Arrow, GeneralContact } from "../shared";
import { pageMetadata, site } from "../site";

export const metadata = pageMetadata(
  "/about",
  `About ${site.founder} and ${site.name}`,
  `Meet the founder of ${site.name} and see how his work in Formula 1, data science and AI shapes the studio’s products.`,
);

export default function About() {
  return (
    <>
      <div className="wrap profile">
        <div>
          <div className="label">
            <i />
            About us
          </div>
          <h1>
            Meet <em>Adam.</em>
          </h1>
          <p>
            {site.founder} founded {site.name}, an independent UK studio. He
            builds his own products and works directly with your team on
            software engineering, data science and automation with AI agents.
          </p>
          <div className="actions flex flex-wrap">
            {Object.values(site.profiles).map(({ name, href }) => (
              <a key={href} className="text-link" href={href}>
                {name} <Arrow />
              </a>
            ))}
          </div>
        </div>
        <figure>
          <Image
            src="/adam-jaamour.webp"
            width={400}
            height={400}
            loading="eager"
            alt={`${site.founder} speaking into a microphone`}
          />
          <figcaption className="label">
            {site.founder} &nbsp; / &nbsp; Founder
          </figcaption>
        </figure>
      </div>
      <section className="wrap split">
        <h2>
          Inside the studio<em>.</em>
        </h2>
        <div className="story space-y-6">
          <h3>Two people, two countries, one film.</h3>
          <p>
            Picking a film together sounds easy until you discover that only one
            of you can stream it. That’s the problem behind{" "}
            <a href={site.products.globe.href}>{site.products.globe.name}</a>.
            It compares two countries’ catalogues so you can start with the
            titles you both have access to.
          </p>
          <p>
            That’s the thinking behind the studio’s name. Ask what happens after
            the search, and the feature changes. A list of popular films becomes
            a shortlist you can actually watch together.
          </p>
          <p>
            Take a task your team repeats every day, like checking orders. Which
            steps could an AI agent handle? What if the order and invoice
            disagree? Adam works with you to decide where the agent should stop
            and what a person needs to see to resolve the issue.
          </p>
          <Link className="text-link" href="/#philosophy">
            Explore our philosophy <Arrow />
          </Link>
        </div>
      </section>
      <section className="wrap split">
        <div>
          <h2>
            Adam’s background<em>.</em>
          </h2>
          <p>Roles held by Adam outside the studio.</p>
        </div>
        <div className="story space-y-6">
          <h3>Software engineering in Formula 1</h3>
          <p>
            On placement with Scuderia Toro Rosso, Adam worked on a web
            application that delivered aerodynamic simulation data to the team.
            That experience with reliability and performance informs the
            software he builds and maintains today.
          </p>
          <h3>Data science at NewDay</h3>
          <p>
            After an MSc in Artificial Intelligence at the University of St
            Andrews, Adam worked on credit risk models at NewDay. The job
            included explaining predictions and checking how the models
            performed in use.
          </p>
          <h3>AI engineering at causaLens</h3>
          <p>
            As a Lead Forward-Deployed AI Engineer at{" "}
            <a href="https://causalens.com/">causaLens</a>, Adam builds AI
            agents to help data science teams automate parts of their work.
          </p>
          <Link className="text-link" href="/#products">
            See the studio’s products <Arrow />
          </Link>
        </div>
      </section>
      <GeneralContact />
    </>
  );
}
