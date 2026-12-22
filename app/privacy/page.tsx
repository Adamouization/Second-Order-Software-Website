import Link from "next/link";
import { Email, Notice, noticeMetadata } from "../notices";
import { site } from "../site";
import { ManageAnalytics } from "../analytics";

export const metadata = noticeMetadata(
  "/privacy",
  "Privacy notice",
  `How ${site.name} handles visits, analytics and enquiries, and how to exercise your privacy rights.`,
);

export default function Privacy() {
  return (
    <Notice
      updated="2026-12-22"
      title="Privacy notice"
      intro={`This draft covers visits to ${site.domain} and messages you send us. Our software products and client projects have their own arrangements.`}
      parts={[
        {
          id: "controller",
          title: "Who is responsible",
          body: (
            <p>
              {site.operator}, trading as {site.name}, is the UK data controller
              for this website. Email <Email /> about your information or see
              our <Link href="/legal">business details</Link>.
            </p>
          ),
        },
        {
          id: "visits",
          title: "When you visit",
          body: (
            <>
              <p>
                Your browser sends technical information to the hosting service
                to request pages and files. This can include your IP address,
                browser and device information, the requested URL, referring
                page, time and response status.
              </p>
              <p>
                Our intended host, Vercel, may log requests and errors. Our
                legitimate interests are delivering the website, diagnosing
                faults, preventing abuse and keeping the service secure.
              </p>
            </>
          ),
        },
        {
          id: "enquiries",
          title: "When you contact us",
          body: (
            <>
              <p>
                The <Link href="/consulting#contact">project form</Link>{" "}
                requires your name, email address and project details so we can
                understand your request and reply. You can include your company
                and select a service to give us more context.
              </p>
              <p>
                Your browser sends the form directly to Formspree for
                processing, spam checks and delivery. It may also receive
                technical information such as your IP address and browser type.
                If you see “Open email draft”, the details go to your email app
                instead. You decide whether to send the draft.
              </p>
              <p>
                When you email us, we receive your address, message, any
                attachments and related correspondence. You have no legal
                obligation to enquire. Without enough contact information we may
                be unable to respond.
              </p>
              <p>
                We rely on the need to take steps at your request before a
                contract with you, where applicable. For general or business
                enquiries, we rely on our legitimate interests in handling
                correspondence, assessing potential work and preventing spam.
                Legal obligations may require us to deal with rights requests or
                preserve records.
              </p>
            </>
          ),
        },
        {
          id: "analytics",
          title: "Cookies and analytics",
          body: (
            <>
              <p>
                We use essential browser storage to remember one choice: whether
                you accept or reject analytics. It stays in this browser until
                you change it, clear site data or we reset the choice. If
                storage is unavailable, analytics stays off.
              </p>
              <p>
                Only if you accept, we load Google Tag Manager so analytics tags
                can measure page visits and successful project enquiries. The
                enquiry event contains no form values. Depending on the tags
                enabled, Google may process page URLs, referrers, browser and
                device details, IP addresses, online identifiers and activity.
                Analytics cookies can recognise repeat visits. Our proposed
                basis for this processing is consent. Advertising permissions
                stay denied.
              </p>
              <p>
                If Google Analytics is enabled, cookies such as{" "}
                <strong>_ga</strong> and <strong>_ga_…</strong> can distinguish
                browsers and maintain sessions. Their default lifetime is two
                years, subject to browser limits and configuration. The exact
                tags and durations are under review.
              </p>
              <p>
                You can reject analytics and still use the site. Withdrawing
                consent reloads the page, stops future tag loading and attempts
                to remove known analytics cookies. It does not affect earlier
                lawful processing. Browser controls can remove remaining site
                data.
              </p>
              <ManageAnalytics />
            </>
          ),
        },
        {
          id: "sharing",
          title: "Who receives information",
          body: (
            <>
              <p>
                Providers involved may include Vercel for hosting, Formspree for
                form submissions, our email provider for correspondence and
                Google for optional analytics. Their service providers may also
                handle information. We may need to disclose information to meet
                a legal obligation or deal with a legal claim.
              </p>
              <p>
                Links to products, social profiles and other websites take you
                to services with their own privacy practices. This website does
                not use your enquiry to make automated decisions with legal or
                similarly significant effects.
              </p>
            </>
          ),
        },
        {
          id: "transfers",
          title: "International transfers",
          body: (
            <>
              <p>
                Providers may process data outside the UK, including in the
                United States. Restricted transfers need a valid UK transfer
                mechanism, such as UK adequacy regulations or appropriate
                safeguards such as the UK International Data Transfer Agreement
                or UK Addendum.
              </p>
              <p>
                The destinations and safeguards for each provider are still
                under review. Contact <Email /> for details or a copy of
                applicable safeguards.
              </p>
            </>
          ),
        },
        {
          id: "retention",
          title: "How long information is kept",
          body: (
            <>
              <p>
                For enquiries, the relevant factors are whether the conversation
                is active, whether it leads to a project and whether
                correspondence is needed for legal obligations or potential
                claims. Copies can exist in Formspree, email accounts and
                backups.
              </p>
              <p>
                Technical log retention depends on security and troubleshooting
                needs and the hosting plan. Analytics retention and cookie
                lifetimes depend on the tags and account settings. Specific
                periods and deletion arrangements remain subject to review.
              </p>
            </>
          ),
        },
        {
          id: "rights",
          title: "Your rights",
          body: (
            <>
              <p>
                Depending on the circumstances, you can request access,
                correction, deletion, restriction or a portable copy of your
                information. You can withdraw consent at any time using Cookie
                settings.
              </p>
              <p>
                <strong>Right to object:</strong> You may object to processing
                based on legitimate interests for reasons related to your
                situation. We must stop unless we can show overriding compelling
                grounds or need the information for legal claims.
              </p>
            </>
          ),
        },
        {
          id: "contact",
          title: "Requests and complaints",
          body: (
            <>
              <p>
                Email <Email /> to exercise a right, raise a concern or
                complain. We may need information to confirm your identity. You
                can also{" "}
                <a href="https://ico.org.uk/make-a-complaint/">
                  complain to the Information Commissioner’s Office
                </a>
                , the UK data protection regulator.
              </p>
              <p>
                We’ll update this notice when our practices change. The date
                above identifies the latest revision.
              </p>
            </>
          ),
        },
      ]}
    />
  );
}
