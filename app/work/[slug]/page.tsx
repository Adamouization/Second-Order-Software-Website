import Link from "next/link";
import { notFound } from "next/navigation";
import { services } from "../../services";
import { Arrow, GeneralContact } from "../../shared";
import { pageMetadata, site } from "../../site";
import Demo from "./demo";

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

async function getExample({ params }: Props) {
  const { slug } = await params;
  return services.find((item) => item.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const item = await getExample(props);
  return pageMetadata(
    `/work/${item.slug}`,
    `${item.article} — ${site.name}`,
    item.paragraphs[0],
  );
}

export default async function Example(props: Props) {
  const item = await getExample(props);
  return (
    <>
      <article>
        <div className="wrap detail">
          <Link className="label" href="/#work">
            Selected work <Arrow />
          </Link>
          <h1>
            {item.work}
            <em>.</em>
          </h1>
          <div className="label mb-4">{item.context}</div>
          <p>{item.evidence}</p>
          {item.slug === "ai-engineering" && (
            <div className="story mt-6 space-y-5">
              <p>
                To build{" "}
                <a href="https://causalens.com/our-digital-worker-factory">
                  AI agents
                </a>, causaLens combines reusable workflow templates with checks on each
                agent’s output. Engineers define which decisions need human
                approval. The same approach can support finance, procurement
                and compliance teams.
              </p>
            </div>
          )}
          {item.slug === "software-engineering" && (
            <a className="text-link mt-6" href={site.products.globe.href}>
              Try GlobeFlix <Arrow />
            </a>
          )}
        </div>
        <section className="wrap split">
          <div>
            <h2>{item.article}</h2>
            <p>
              Engineering note by {site.founder}. The example uses fictional
              data to illustrate the approach.
            </p>
          </div>
          <div className="story space-y-6">
            {item.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <div className="demo">
              <h3>{item.demo}</h3>
              <Demo slug={item.slug} />
            </div>
            <Link className="text-link" href={`/consulting/${item.slug}`}>
              {item.title} <Arrow />
            </Link>
          </div>
        </section>
      </article>
      <GeneralContact />
    </>
  );
}
