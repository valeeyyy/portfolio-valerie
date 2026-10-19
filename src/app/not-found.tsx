import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { accentButtonClass } from "@/lib/styles";
import Marker from "@/components/ui/Marker";

export default function NotFound() {
  return (
    <section className="relative grid min-h-[90vh] place-items-center overflow-hidden px-6 pt-24">
      <div className="relative text-center">
        <p className="font-display text-[34vw] leading-none text-blush md:text-[16rem]">
          <Marker>404</Marker>
        </p>
        <h1 className="mt-2 text-3xl text-blush md:text-5xl">Lost in the ether.</h1>
        <p className="mx-auto mt-4 max-w-md text-mauve">
          The page you&apos;re looking for drifted off somewhere. Let&apos;s get you back on course.
        </p>
        <Link
          href="/"
          className={`mt-10 px-6 py-3 ${accentButtonClass}`}
        >
          <ArrowLeft className="size-4" /> Back home
        </Link>
      </div>
    </section>
  );
}
