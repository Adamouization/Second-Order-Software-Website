import type { ReactNode } from "react";
import { site, pageMetadata, type Route } from "./site";
import styles from "./notices.module.css";

export function noticeMetadata(
  path: Route,
  title: string,
  description: string,
) {
  return pageMetadata(path, `${title} — ${site.name}`, description);
}

export function Email({ consulting = false }: { consulting?: boolean }) {
  const email = consulting ? site.contacts.consulting : site.contacts.general;
  return <a href={`mailto:${email}`}>{email}</a>;
}

type Part = { id: string; title: string; body: ReactNode };

export function Notice({
  title,
  intro,
  updated,
  parts,
}: {
  title: string;
  intro: string;
  updated: string;
  parts: Part[];
}) {
  return (
    <article className={`wrap ${styles.notice}`}>
      <div className={styles.head}>
        <div className="label">
          <i />
          Draft for review
        </div>
        <h1>
          {title}
          <em>.</em>
        </h1>
        <p>{intro}</p>
        <div className={styles.date}>
          Last updated{" "}
          <time dateTime={updated}>
            {new Date(updated).toLocaleDateString("en-GB", {
              dateStyle: "long",
              timeZone: "UTC",
            })}
          </time>
        </div>
      </div>
      <div className={styles.layout}>
        <aside>
          <div className="label">On this page</div>
          <ol>
            {parts.map(({ id, title }, index) => (
              <li key={id}>
                <a href={`#${id}`}>
                  <span aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {title}
                </a>
              </li>
            ))}
          </ol>
        </aside>
        <div>
          {parts.map(({ id, title, body }, index) => (
            <section key={id} id={id}>
              <h2>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {title}
              </h2>
              {body}
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
