import { Arrow } from "../shared";
import { pageMetadata, site } from "../site";
import Enquiry from "./enquiry";
import styles from "./consulting.module.css";

const title = `Software Engineering, Data Science & AI Consulting UK — ${site.name}`;
const description =
  "Work with us on bespoke software, predictive models and AI automation. We can build for you or join your team as a fractional CTO or engineering consultant.";

export const metadata = pageMetadata("/consulting", title, description);

const specialisms = [
  {
    title: "Software Engineering",
    work: "We build bespoke SaaS products, connect your tools through backend APIs and review your software architecture.",
    example:
      "Your team handles every account change by email. Give customers a secure portal to manage their own subscriptions.",
    icon: "M3 9 18 2l15 7-15 7z M3 17l15 7 15-7 M3 25l15 7 15-7",
  },
  {
    title: "Data Science",
    work: "We turn scattered records into reliable datasets and test predictive models against the decisions your team makes today.",
    example:
      "We can forecast demand to guide restocking or use past campaign results to predict which customers are most likely to respond to a new offer.",
    icon: "M4 3v28h29 M9 24l7-10 6 4 10-13 M24 5h8v8",
  },
  {
    title: "Agentic AI & Automation",
    work: "We connect AI agents to your systems to handle repetitive steps and define when a workflow needs human review.",
    example:
      "Invoices pile up in a shared inbox. An agent can match them to purchase orders and flag price discrepancies for approval.",
    icon: "M4 5h10v10H4z M22 21h10v10H22z M14 10h13v6m-4-4 4 4 4-4 M22 26H9v-6m-4 4 4-4 4 4",
  },
];

const steps = [
  [
    "Discovery",
    "Show us how your team works today. We’ll identify what’s getting in the way and agree how to measure improvement.",
  ],
  [
    "Scoping",
    "Together we decide what to tackle first, which data and systems we’ll need, and what a successful result looks like.",
  ],
  [
    "Building",
    "We build the product, model or AI workflow in stages. Your team tries it on real tasks, and we use the results to refine it.",
  ],
  [
    "Delivery",
    "We adapt delivery to your team. We can roll out the solution with you, train the people who’ll run it or provide ongoing support.",
  ],
];

const workEmail = site.contacts.consulting;

function Layers() {
  return (
    <svg className={styles.layers} viewBox="0 0 500 400" aria-hidden="true">
      <defs>
        <pattern
          id="points"
          width="20"
          height="20"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="10" cy="10" r="1" fill="currentColor" opacity=".22" />
        </pattern>
      </defs>
      <rect width="500" height="400" fill="url(#points)" />
      <g fill="none" stroke="currentColor" strokeWidth="1.35">
        {Array.from({ length: 55 }, (_, i) => (
          <rect
            key={i}
            x="-146"
            y="-146"
            width="292"
            height="292"
            rx={28 + i}
            transform={`translate(250 ${115 + i * 3.14}) scale(1 .48) rotate(${45 + i * 1.65})`}
          />
        ))}
      </g>
    </svg>
  );
}

export default function Consulting() {
  return (
    <>
      <div className={`wrap ${styles.hero}`}>
        <div>
          <div className="label">
            <i />
            Consulting
          </div>
          <h1>
            Complex problems.
            <br />
            <em>Practical solutions.</em>
          </h1>
          <p>
            We help businesses build software, make better use of their data and
            automate complex workflows with AI.
          </p>
          <p>
            We bring engineering experience from Formula 1, financial services
            and artificial intelligence to your project.
          </p>
          <a href="#contact" className="button mt-8">
            Get in touch <Arrow direction="down" />
          </a>
        </div>
        <Layers />
      </div>
      <section className="wrap">
        <h2>
          How we can help<em>.</em>
        </h2>
        <div className={styles.specialisms}>
          {specialisms.map(({ title, work, example, icon }) => (
            <article key={title}>
              <svg
                width="36"
                height="36"
                viewBox="0 0 36 36"
                fill="none"
                stroke="var(--blue)"
                strokeWidth="1.8"
                strokeLinejoin="round"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d={icon} />
              </svg>
              <h3>{title}</h3>
              <p>{work}</p>
              <div className={styles.example}>
                <span className="label">For example</span>
                {example}
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className={styles.process}>
        <div className="wrap split">
          <div>
            <h2>
              Working together<em>.</em>
            </h2>
            <p>
              We adapt to your needs and how you work. We can build for you or
              join your team as a fractional CTO or engineering consultant.
            </p>
          </div>
          <ol>
            {steps.map(([title, detail], i) => (
              <li className="service" key={title}>
                <span aria-hidden="true">0{i + 1}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className={`wrap split ${styles.contact}`} id="contact">
        <div>
          <h2>
            Tell us about your project<em>.</em>
          </h2>
          <p>
            What’s the problem, when do you need a solution and what constraints
            should we know about?
          </p>
          <p>
            Prefer to talk? Ask us to arrange an introductory call in your
            message.
          </p>
          <a className="text-link" href={`mailto:${workEmail}`}>
            {workEmail} <Arrow />
          </a>
        </div>
        <Enquiry workEmail={workEmail} />
      </section>
    </>
  );
}
