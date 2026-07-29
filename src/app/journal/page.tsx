import type { Metadata } from "next";
import Image from "next/image";
import AnimatedHeading from "@/components/AnimatedHeading";
import AnimatedParagraph from "@/components/AnimatedParagraph";
import SectionWrapper from "@/components/SectionWrapper";
import { journalEntries } from "@/data/journal";

export const metadata: Metadata = {
  title: "Journal",
  description: "Notes on design, materials, and practice from Four Seasons Architecture.",
};

export default function JournalPage() {
  return (
    <div className="pb-28 pt-40 sm:pb-40 sm:pt-48">
      <div className="mx-auto max-w-[1600px] px-6 sm:px-10">
        <p className="text-xs uppercase tracking-[0.2em] text-warm-grey">Journal</p>
        <AnimatedHeading
          as="h1"
          className="mt-4 max-w-2xl font-display text-4xl uppercase leading-[0.95] tracking-tight sm:text-6xl"
        >
          Notes on Design &amp; Practice
        </AnimatedHeading>
        <AnimatedParagraph delay={0.15} className="mt-6 max-w-lg text-warm-grey">
          Occasional writing from the studio on materials, process, and the buildings we admire.
        </AnimatedParagraph>

        <SectionWrapper className="mt-20 grid gap-x-10 gap-y-16 sm:grid-cols-2">
          {journalEntries.map((entry) => (
            <article key={entry.slug} className="group">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone">
                <Image
                  src={entry.image.src}
                  alt={entry.title}
                  fill
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="duotone object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>
              <p className="mt-5 text-xs uppercase tracking-[0.15em] text-warm-grey">{entry.date}</p>
              <h2 className="mt-2 font-display text-xl uppercase tracking-tight sm:text-2xl">{entry.title}</h2>
              <p className="mt-3 max-w-md text-warm-grey">{entry.excerpt}</p>
            </article>
          ))}
        </SectionWrapper>
      </div>
    </div>
  );
}
