import Link from "next/link";
import { site } from "./site";
import { services } from "./services";

export function SelectedWork() {
  return (
    <section id="work" className="wrap">
      <h2>
        Selected work<em>.</em>
      </h2>
      <div className="work-grid">
        {services.map(({ slug, context, work, evidence }) => (
          <article key={slug}>
            <div className="label">{context}</div>
            <h3>{work}</h3>
            <p>{evidence}</p>
            <Link className="text-link" href={`/work/${slug}`}>
              Explore the example <Arrow />
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}

export function GeneralContact() {
  const email = site.contacts.consulting;
  return (
    <section id="contact" className="general-contact">
      <div className="wrap">
        <h2>Let’s solve a problem.</h2>
        <p>
          Tell us what you’re trying to achieve and what’s getting in the way.
        </p>
        <Link href="/consulting#contact">
          Discuss a project <Arrow />
        </Link>
        <div>
          <a className="direct" href={`mailto:${email}`}>
            {email}
          </a>
        </div>
      </div>
    </section>
  );
}

export function Arrow({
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
