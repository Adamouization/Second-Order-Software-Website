import Link from "next/link";
import { notFound } from "next/navigation";
import { services } from "../../services";
import { Arrow, GeneralContact } from "../../shared";
import { origin, pageMetadata, site } from "../../site";

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

async function getService({ params }: Props) {
  const { slug } = await params;
  return services.find((item) => item.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const service = await getService(props);
  return pageMetadata(
    `/consulting/${service.slug}`,
    `${service.title} — ${site.name}`,
    service.summary,
  );
}

export default async function Service(props: Props) {
  const service = await getService(props);
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.summary,
    url: `${origin}/consulting/${service.slug}`,
    provider: {
      "@type": "Organization",
      "@id": `${origin}/#organisation`,
      name: site.name,
    },
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <div className="wrap detail">
        <Link className="label" href="/consulting">
          All services <Arrow />
        </Link>
        <h1>
          {service.title}
          <em>.</em>
        </h1>
        <p>{service.summary}</p>
        <Link className="button mt-7" href="/consulting#contact">
          Discuss a project <Arrow />
        </Link>
      </div>
      <section className="wrap split">
        <div>
          <h2>
            How it works<em>.</em>
          </h2>
          <p>{service.example}</p>
        </div>
        <div>
          {service.capabilities.map(([heading, text], index) => (
            <div className="service" key={heading}>
              <span aria-hidden="true">0{index + 1}</span>
              <div>
                <h3>{heading}</h3>
                <p>{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="wrap split">
        <h2>
          {service.work}
          <em>.</em>
        </h2>
        <div className="story space-y-5">
          <div className="label">{service.context}</div>
          <p>{service.evidence}</p>
          <Link className="text-link" href={`/work/${service.slug}`}>
            {service.article} <Arrow />
          </Link>
        </div>
      </section>
      <GeneralContact />
    </>
  );
}
