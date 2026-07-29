import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import WorkGrid from "@/components/WorkGrid";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "A portfolio of residential, commercial, hospitality, interiors, and public architecture by Four Seasons Architecture.",
};

export default function WorkPage() {
  const featured = projects[0];

  return (
    <div className="pb-28 sm:pb-40">
      {/* Featured project banner */}
      <section className="group relative mt-24 h-[70vh] min-h-[420px] w-full overflow-hidden bg-charcoal sm:mt-32">
        <Image
          src={featured.heroImage.src}
          alt={`${featured.title}, ${featured.location}`}
          fill
          priority
          sizes="100vw"
          className="duotone object-cover transition-transform duration-1000 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <div className="absolute inset-x-0 bottom-0 flex flex-col items-start justify-between gap-8 p-6 sm:flex-row sm:items-end sm:p-10">
          <div className="max-w-2xl text-white">
            <p className="mb-4 text-xs uppercase tracking-[0.2em] text-white/70">
              Featured Project &middot; {featured.year}
            </p>
            <h1 className="font-display text-4xl uppercase leading-none sm:text-6xl lg:text-7xl">
              {featured.title}
            </h1>
            <p className="mt-6 max-w-lg text-white/80">{featured.summary}</p>
          </div>
          <Link
            href={`/work/${featured.slug}`}
            data-cursor-hover
            className="flex h-16 w-16 shrink-0 items-center justify-center border border-white/30 text-white transition-all duration-500 hover:bg-white hover:text-charcoal"
            aria-label={`View ${featured.title}`}
          >
            &rarr;
          </Link>
        </div>
      </section>

      <div className="mx-auto max-w-[1600px] px-6 pt-16 sm:px-10">
        <WorkGrid projects={projects} />
      </div>
    </div>
  );
}
