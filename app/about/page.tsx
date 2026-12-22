import Image from "next/image";
import portrait from "../../public/adam-jaamour-speaking.webp";
import Link from "next/link";
import { Arrow, GeneralContact } from "../shared";
import { pageMetadata, site } from "../site";
import { Notation } from "../philosophy";

export const metadata = pageMetadata(
  "/about",
  `About ${site.founder} and ${site.name}`,
  `Meet ${site.founder}, the UK engineer behind ${site.name}, and explore his experience in Formula 1, credit risk, fraud detection and AI automation.`,
);

export default function About() {
  return (
    <>
      <div className="wrap profile">
        <div>
          <div className="label">
            <i />
            About the founder
          </div>
          <h1>
            Meet <em>Adam.</em>
          </h1>
          <p>
            I’m {site.founder}, a UK-based software engineer, AI engineer and
            data scientist. I founded {site.name} to build independent products
            and help teams solve difficult technical problems.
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
          <div className="portrait">
            <Image
              src={portrait}
              width={300}
              height={400}
              loading="eager"
              alt={`${site.founder} presenting “Building agentic workflows” to an audience`}
            />
          </div>
          <figcaption className="label">
            {site.founder} &nbsp; / &nbsp; Founder
          </figcaption>
        </figure>
      </div>
      <section className="wrap split">
        <h2>
          My background<em>.</em>
        </h2>
        <div className="story space-y-6">
          <h3>AI engineering at causaLens</h3>
          <p>
            As a Lead Forward-Deployed AI Engineer at{" "}
            <a href="https://causalens.com/">causaLens</a>, I work with
            enterprise clients across industries to identify processes we can
            automate. I lead a team of engineers who build and deploy AI agents
            that carry out those workflows.
          </p>
          <h3>Data science at NewDay</h3>
          <p>
            After my MSc in Artificial Intelligence at the University of St
            Andrews, I worked on predictive models for credit risk and fraud
            detection at NewDay. I explained their predictions and monitored
            how the models performed in use.
          </p>
          <h3>Software engineering in Formula 1</h3>
          <p>
            On placement with the Scuderia Toro Rosso team, I worked on a web application
            that delivered aerodynamic simulation data to the team.
          </p>
          <Link className="text-link" href="/#work">
            Explore selected work <Arrow />
          </Link>
        </div>
      </section>
      <Notation />
      <GeneralContact />
    </>
  );
}
