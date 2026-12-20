import { site } from "./site";

export function GeneralContact() {
  const email = site.contacts.general;
  return (
    <section id="contact" className="general-contact">
      <div className="wrap">
        <h2>Work with us.</h2>
        <p>
          What’s slowing your team down? Tell us what you’ve tried and what
          you’d like to change.
        </p>
        <a href={`mailto:${email}`}>
          {email}
          <Arrow />
        </a>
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
