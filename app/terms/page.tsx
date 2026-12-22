import Link from "next/link";
import { Email, Notice, noticeMetadata } from "../notices";
import { site } from "../site";

export const metadata = noticeMetadata(
  "/terms",
  "Website terms",
  `Terms for using ${site.domain}, including permitted use, ownership and the scope of consulting enquiries.`,
);

export default function Terms() {
  return (
    <Notice
      updated="2026-12-20"
      title="Website terms"
      intro={`These draft terms cover your use of ${site.domain}. Separate agreements apply to our software products and consulting work.`}
      parts={[
        {
          id: "scope",
          title: "Using this website",
          body: (
            <p>
              We are {site.operator}, trading as {site.name}. Please read these
              terms before using the site. By using it you agree to these terms.
              If you do not agree, please stop using it. Our{" "}
              <Link href="/privacy">privacy notice</Link> describes how we
              handle personal data.
            </p>
          ),
        },
        {
          id: "conduct",
          title: "Acceptable use",
          body: (
            <p>
              Use the website lawfully and respect other people’s rights. Do not
              interfere with its operation, attempt unauthorised access, send
              malicious content or use the enquiry form for spam. Only share
              information you have permission to send.
            </p>
          ),
        },
        {
          id: "rights",
          title: "Intellectual property",
          body: (
            <p>
              We or our licensors retain rights in the text, code, illustrations
              and other content. You may read, link to and save material for
              personal use or internal evaluation. For other reuse, seek
              permission unless the law or a relevant licence allows it.
              Third-party trade marks remain with their owners.
            </p>
          ),
        },
        {
          id: "links",
          title: "External links and products",
          body: (
            <p>
              Third parties control their own sites and may change them. Links
              are provided for convenience. If you use a product linked from
              this site, check that product’s terms and privacy information
              before signing up or buying.
            </p>
          ),
        },
        {
          id: "consulting",
          title: "Consulting enquiries",
          body: (
            <p>
              An enquiry, an acknowledgement or a request for a call does not
              book work or create a consulting contract. We agree scope, fees,
              timing, responsibilities and rights in deliverables separately
              with each client.
            </p>
          ),
        },
        {
          id: "liability",
          title: "Accuracy and responsibility",
          body: (
            <>
              <p>
                We aim to keep this site accurate, but information may change
                and access may be interrupted. Examples illustrate possible
                approaches. They are general information, not advice tailored to
                your circumstances or a promise of results.
              </p>
              <p>
                To the extent permitted by law, we exclude liability for losses
                that were not reasonably foreseeable. Nothing here limits
                liability for fraud, fraudulent misrepresentation, death or
                personal injury caused by negligence, or anything else the law
                does not allow us to exclude. Your statutory rights are
                unaffected.
              </p>
            </>
          ),
        },
        {
          id: "law",
          title: "Applicable law and disputes",
          body: (
            <p>
              Applicable law and the courts that can hear a dispute depend on
              the relevant legal rules and the circumstances. These terms do not
              select an exclusive UK jurisdiction. Consumers keep the mandatory
              protections and rights to bring proceedings locally that apply
              where they live.
            </p>
          ),
        },
        {
          id: "contact",
          title: "Changes and contact",
          body: (
            <p>
              We may revise these terms for future use of the site. Check the
              date above for the latest version. If you have questions, email{" "}
              <Email /> or see our{" "}
              <Link href="/legal">business information</Link>.
            </p>
          ),
        },
      ]}
    />
  );
}
