import type { Metadata } from "next";
import RevealImage from "@/components/RevealImage";
import AnimatedHeading from "@/components/AnimatedHeading";
import AnimatedParagraph from "@/components/AnimatedParagraph";
import SectionWrapper from "@/components/SectionWrapper";
import CTASection from "@/components/CTASection";
import { placeholder } from "@/lib/images";
import { principal, values, missionStatement, philosophy, timeline, awards, affiliations } from "@/data/about";

export const metadata: Metadata = {
  title: "About",
  description: "The story, values, and design philosophy behind Four Seasons Architecture.",
};

export default function AboutPage() {
  return (
    <div className="pb-28 pt-40 sm:pb-40 sm:pt-48">
      {/* Studio intro hero */}
      <section className="mx-auto max-w-[1600px] px-6 sm:px-10">
        <p className="mb-6 text-xs uppercase tracking-[0.2em] text-warm-grey">
          Established {timeline[0]?.year}
        </p>
        <AnimatedHeading
          as="h1"
          className="max-w-4xl font-display text-4xl uppercase leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
        >
          Buildings shaped by their place, and the people who use them.
        </AnimatedHeading>

        <div className="mt-16 grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <RevealImage
              image={placeholder("studio-interior", 2000, 1125)}
              alt="Inside the Four Seasons Architecture studio"
              className="aspect-[16/9] w-full"
            />
          </div>
          <div className="lg:col-span-5">
            <AnimatedParagraph delay={0.15} className="text-lg text-warm-grey">
              {missionStatement}
            </AnimatedParagraph>
            <div className="mt-8 h-px w-full bg-border" />
            <p className="mt-8 text-xs uppercase tracking-[0.15em] text-warm-grey">
              {principal.name} &middot; {principal.title}
            </p>
          </div>
        </div>
      </section>

      {/* Three pillars */}
      <SectionWrapper className="mt-28 bg-stone py-28 sm:mt-40 sm:py-40">
        <div className="mx-auto max-w-[1600px] px-6 sm:px-10">
          <p className="mb-4 text-xs uppercase tracking-[0.2em] text-warm-grey">Our Philosophy</p>
          <AnimatedHeading as="h2" className="mb-16 font-display text-3xl uppercase tracking-tight sm:text-5xl">
            Pillars of Practice
          </AnimatedHeading>
          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
            {philosophy.map((item, i) => (
              <div key={item.title} className="border-l border-border pl-8 pt-2">
                <span className="mb-6 block text-xs uppercase tracking-[0.2em] text-charcoal">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-xl uppercase tracking-tight sm:text-2xl">{item.title}</h3>
                <p className="mt-4 text-sm text-warm-grey">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* Founder */}
      <SectionWrapper className="mx-auto max-w-[1600px] px-6 py-28 sm:px-10 sm:py-40">
        <div className="grid gap-16 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="lg:col-span-5">
            <RevealImage
              image={principal.portrait}
              alt={`Portrait of ${principal.name}`}
              className="aspect-[4/5] w-full"
            />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="mb-6 text-xs uppercase tracking-[0.2em] text-warm-grey">Founder &amp; Principal</p>
            <AnimatedHeading as="h2" className="font-display text-3xl uppercase tracking-tight sm:text-5xl">
              {principal.name}
            </AnimatedHeading>
            <p className="mt-8 max-w-xl text-warm-grey">{principal.bio}</p>
            <div className="mt-10 border-t border-border pt-8">
              <p className="text-xs uppercase tracking-[0.15em] text-warm-grey">{principal.title}</p>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Values */}
      <SectionWrapper className="mx-auto max-w-[1600px] px-6 pb-28 sm:px-10 sm:pb-40">
        <p className="mb-14 text-xs uppercase tracking-[0.2em] text-warm-grey">Our Values</p>
        <div className="grid gap-10 border-t border-border pt-10 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((value, i) => (
            <div key={value.title}>
              <p className="text-xs uppercase tracking-[0.2em] text-warm-grey">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-4 font-display text-xl uppercase tracking-tight sm:text-2xl">{value.title}</h3>
              <p className="mt-3 text-sm text-warm-grey">{value.description}</p>
            </div>
          ))}
        </div>
      </SectionWrapper>

      {/* Timeline */}
      <SectionWrapper className="bg-charcoal py-28 text-white sm:py-40">
        <div className="mx-auto max-w-[1600px] px-6 sm:px-10">
          <p className="mb-4 text-xs uppercase tracking-[0.2em] text-white/50">The Journey</p>
          <AnimatedHeading as="h2" className="mb-24 font-display text-3xl uppercase tracking-tight sm:text-5xl">
            Evolution of Form
          </AnimatedHeading>
          <div className="flex flex-col gap-16 sm:gap-20">
            {timeline.map((entry, i) => (
              <div key={entry.year} className="grid gap-6 sm:grid-cols-12 sm:items-center sm:gap-10">
                <p
                  className={`font-display text-5xl leading-none text-white/20 sm:col-span-2 sm:text-6xl ${
                    i % 2 === 1 ? "sm:order-2 sm:text-right" : ""
                  }`}
                >
                  {entry.year}
                </p>
                <p className={`text-white/80 sm:col-span-5 ${i % 2 === 1 ? "sm:col-start-7" : "sm:col-start-4"}`}>
                  {entry.event}
                </p>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* Distinctions */}
      <SectionWrapper className="mx-auto max-w-[1600px] px-6 py-28 sm:px-10 sm:py-40">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <AnimatedHeading as="h2" className="mb-8 font-display text-3xl uppercase tracking-tight sm:text-4xl">
              Distinctions
            </AnimatedHeading>
            <p className="mb-8 text-warm-grey">
              Our commitment to excellence has been recognized by leading institutions in the
              architectural world.
            </p>
            <div className="flex flex-wrap gap-3">
              {affiliations.map((affiliation) => (
                <span
                  key={affiliation}
                  className="border border-border px-4 py-2 text-[10px] uppercase tracking-[0.15em] text-warm-grey"
                >
                  {affiliation}
                </span>
              ))}
            </div>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <ul className="flex flex-col divide-y divide-border border-t border-border">
              {awards.map((award) => (
                <li key={award} className="group flex items-center justify-between gap-6 py-8">
                  <span className="text-warm-grey transition-colors group-hover:text-charcoal">{award}</span>
                  <span className="shrink-0 text-warm-grey opacity-0 transition-opacity group-hover:opacity-100">
                    &rarr;
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </SectionWrapper>

      <CTASection
        heading="Begin your legacy."
        ctaLabel="Start a Conversation"
        ctaHref="/contact"
        imageSeed="about-cta"
      />
    </div>
  );
}
