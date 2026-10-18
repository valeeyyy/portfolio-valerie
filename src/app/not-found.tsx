import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative grid min-h-[90vh] place-items-center overflow-hidden px-6 pt-24">
      <div className="pointer-events-none absolute left-1/2 top-1/2 size-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-fuchsia-600/20 blur-[120px]" />
      <div className="relative text-center">
        <p className="font-display text-gradient animate-gradient text-[34vw] leading-none tracking-[0.005em] md:text-[16rem]">404</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-blush md:text-5xl">Lost in the ether.</h1>
        <p className="mx-auto mt-4 max-w-md text-mauve">
          The page you&apos;re looking for drifted off somewhere. Let&apos;s get you back on course.
        </p>
        <Link
          href="/"
          className="bg-accent-gradient mt-10 inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold text-on-accent shadow-[0_0_40px_-8px_rgb(217_70_239/0.8)] transition-transform hover:scale-105"
        >
          <ArrowLeft className="size-4" /> Back home
        </Link>
      </div>
    </section>
  );
}
