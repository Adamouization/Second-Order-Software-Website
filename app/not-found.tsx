import Link from "next/link";
import { Arrow, GeneralContact } from "./shared";
import { site } from "./site";

export const metadata = { title: `Page not found — ${site.name}` };

export default function NotFound() {
  return (
    <>
      <div className="wrap py-20 md:py-28">
        <h1 className="max-w-[15ch]">
          <em>404.</em> An unexpected outcome.
        </h1>
        <p>Even second-order thinking couldn’t predict this one.</p>
        <p>The page you’re looking for is missing or has moved.</p>
        <Link href="/" className="button mt-8">
          Back to home <Arrow />
        </Link>
      </div>
      <GeneralContact />
    </>
  );
}
