import Link from "next/link";
import { Email, Notice, noticeMetadata } from "../notices";
import { site } from "../site";

export const metadata = noticeMetadata(
  "/legal",
  "Business information",
  `Who operates ${site.domain}, how to contact us and how our products relate to this website.`,
);

export default function Legal() {
  return (
    <Notice
      updated="2026-12-22"
      title="Business information"
      intro={`Who runs ${site.domain}, how to reach us and where to find the terms for our products.`}
      parts={[
        {
          id: "identity",
          title: "Who we are",
          body: (
            <>
              <p>
                {site.name} is the trading name of {site.operator},{" "}
                {site.status}. We operate this website from the United Kingdom.
              </p>
              <p>
                <strong>Business address:</strong>{" "}
                {site.publicAddress || "available on request."}
              </p>
              {site.registrationNumber && (
                <p>
                  <strong>Registration number:</strong>{" "}
                  {site.registrationNumber}
                </p>
              )}
              {site.vatNumber && (
                <p>
                  <strong>VAT number:</strong> {site.vatNumber}
                </p>
              )}
            </>
          ),
        },
        {
          id: "contact",
          title: "Contact us",
          body: (
            <>
              <p>
                For general enquiries, privacy requests or questions about this
                website, email <Email />.
              </p>
              <p>
                To discuss a project, email <Email consulting /> or use our{" "}
                <Link href="/consulting#contact">consulting form</Link>.
              </p>
            </>
          ),
        },
        {
          id: "products",
          title: "Our products",
          body: (
            <>
              <p>
                This website introduces Second Order Software. Each product is a separate
                service. Check its own website for support, pricing, terms and
                privacy information.
              </p>
              <ul>
                {Object.values(site.products).map(({ name, href }) => (
                  <li key={href}>
                    <a href={href}>{name}</a>
                  </li>
                ))}
              </ul>
            </>
          ),
        },
        {
          id: "ownership",
          title: "Ownership and trade marks",
          body: (
            <>
              <p>
                We or our licensors own the original material on this website.
                Other names, trade marks and images belong to their respective
                owners. A reference to another organisation or product does not
                imply a partnership or endorsement.
              </p>
              <p>
                Read our <Link href="/terms">website terms</Link> for permitted
                uses and our <Link href="/privacy">privacy notice</Link> for
                information about personal data.
              </p>
            </>
          ),
        },
      ]}
    />
  );
}
