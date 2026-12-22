import Link from "next/link";
import { Arrow, SelectedWork } from "../shared";
import { services } from "../services";
import { pageMetadata, site } from "../site";
import Enquiry from "./enquiry";
import styles from "./consulting.module.css";

const title = `Software Engineering, Data Science & AI Consulting UK — ${site.name}`;
const description =
  "Work directly with Adam Jaamour on AI automation, bespoke software and machine learning, from technical discovery to delivery or embedded engineering.";

export const metadata = pageMetadata("/consulting", title, description);

const questions = [
  [
    "What projects are a good fit?",
    "Bring a workflow that takes too much time, a product you want to launch or a question your data might answer. One concrete example is enough to start.",
  ],
  [
    "Do I need to know whether I need AI?",
    "No. Show Adam the task and where it breaks down. A rule, a change to your software or a better use of existing tools may solve it.",
  ],
  [
    "Can you work with our existing systems?",
    "Yes. We review the available APIs, data formats and access restrictions before deciding how to integrate with your infrastructure.",
  ],
  [
    "How should we handle sensitive data?",
    "Keep personal records, credentials and confidential documents out of the enquiry form. We can start with synthetic examples and discuss access controls and data handling requirements before any transfer.",
  ],
  [
    "Who owns the software and models?",
    "Ownership and licensing depend on the project agreement and any third-party components. We’ll discuss source code, model rights and handover when scoping the work.",
  ],
  [
    "Can you provide ongoing support?",
    "Yes. We can plan training and handover to your team or scope ongoing maintenance and monitoring separately.",
  ],
  [
    "How do you estimate costs?",
    "We look at the deliverables, integrations, data quality and testing required. Where the scope is uncertain, a short investigation can identify the biggest unknowns first.",
  ],
  [
    "Can you join our engineering team?",
    "Yes. Adam can work with your engineers on a defined part of the project, using your team’s development and review process.",
  ],
];

const steps = [
  [
    "Technical discovery",
    "Investigate a bottleneck, review your architecture or compare building and buying. Leave with a recommendation and a way to measure success.",
  ],
  [
    "Project delivery",
    "Agree the scope and build a product, model or workflow in stages. Your team tests it on real tasks before rollout and handover.",
  ],
  [
    "Embedded engineering",
    "Bring Adam into your team to work alongside your engineers, solve a specific technical problem and share the knowledge needed to maintain the result.",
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
            Services
          </div>
          <h1>
            Complex problems.
            <br />
            <em>Practical solutions.</em>
          </h1>
          <p>
            Work directly with Adam Jaamour to automate a complex process, build
            bespoke software or turn your data into a predictive model.
          </p>
          <a href="#contact" className="button mt-8">
            Discuss a project <Arrow direction="down" />
          </a>
        </div>
        <Layers />
      </div>
      <section className="wrap">
        <h2>
          How we can help<em>.</em>
        </h2>
        <div className={styles.specialisms}>
          {services.map(({ title, summary, example, icon, slug }) => (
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
              <h3>
                <Link href={`/consulting/${slug}`}>
                  {title} <Arrow />
                </Link>
              </h3>
              <p>{summary}</p>
              <div className={styles.example}>
                <span className="label">For example</span>
                {example}
              </div>
            </article>
          ))}
        </div>
      </section>
      <SelectedWork />
      <section className={styles.process}>
        <div className="wrap split">
          <div>
            <h2>
              Working together<em>.</em>
            </h2>
            <p>
              Choose the kind of help you need today. If you’re unsure, start
              with the problem and we’ll suggest a first step.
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
      <section className="wrap split faq">
        <h2>
          Common questions<em>.</em>
        </h2>
        <div>
          {questions.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>
      <section className={`wrap split ${styles.contact}`} id="contact">
        <div>
          <h2>
            Tell us about your project<em>.</em>
          </h2>
          <p>
            What’s getting in your way? Adam will review your enquiry personally
            and suggest a next step.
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
