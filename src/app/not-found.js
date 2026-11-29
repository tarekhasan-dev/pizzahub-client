import Link from "next/link";
import { Pizza } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-[1216px] flex-col items-center px-5 py-24 text-center">
      <span className="grid h-20 w-20 place-items-center rounded-full bg-sage text-tomato">
        <Pizza size={36} aria-hidden="true" />
      </span>
      <p className="font-display mt-6 text-[clamp(5rem,16vw,9rem)] leading-none text-tomato">
        404
      </p>
      <h1 className="font-display mt-2 text-3xl text-ink">
        This page is not on the menu
      </h1>
      <p className="mt-3 max-w-md text-ink-soft">
        The page you are looking for does not exist or has been moved. Let&apos;s
        get you back to some fresh pizza.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn-dark focus-ring">
          Back to Home
        </Link>
        <Link
          href="/menu"
          className="focus-ring inline-flex items-center justify-center rounded-full border border-line bg-white px-6 py-3.5 font-bold text-ink transition hover:bg-sage"
        >
          Browse Menu
        </Link>
      </div>
    </section>
  );
}