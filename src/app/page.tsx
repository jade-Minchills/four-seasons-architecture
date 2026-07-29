import Link from "next/link";
import Hero from "@/components/Hero";
import SectionWrapper from "@/components/SectionWrapper";
import AnimatedHeading from "@/components/AnimatedHeading";
import AnimatedParagraph from "@/components/AnimatedParagraph";
import RevealImage from "@/components/RevealImage";
import ProjectCard from "@/components/ProjectCard";
import ServiceCard from "@/components/ServiceCard";
import ProcessTimeline from "@/components/ProcessTimeline";
import HorizontalGallery from "@/components/HorizontalGallery";
import Testimonials from "@/components/Testimonials";
import CTASection from "@/components/CTASection";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { philosophy, principal, experienceStats, missionStatement } from "@/data/about";
import { placeholder } from "@/lib/images";

const featuredSlugs = [
  "hollow-ridge-house",
  "linden-street-studio",
  "meridian-pavilion",
  "saltmarsh-inn",
  "kestrel-loft-interiors",
  "birchwood-residence",
];

const featuredProjects = featuredSlugs
  .map((slug) => projects.find((p) => p.slug === slug))
  .filter((p): p is (typeof projects)[number] => Boolean(p));

const galleryStrip = [
  ...(projects.find((p) => p.slug === "hollow-ridge-house")?.gallery.slice(0, 2) ?? []),
  ...(projects.find((p) => p.slug === "linden-street-studio")?.gallery.slice(0, 2) ?? []),
  ...(projects.find((p) => p.slug === "meridian-pavilion")?.gallery.slice(0, 2) ?? []),
  ...(projects.find((p) => p.slug === "saltmarsh-inn")?.gallery.slice(0, 2) ?? []),
];

const aboutValues = [
  "Design Excellence",
  "Innovation",
  "Environmental Awareness",
  "Client Relationships",
  "Quality Craftsmanship",
];

export default function Home() {
  return (
    <>
      <Hero />

      {/* About preview */}
      <SectionWrapper className="mx-auto max-w-[1600px] px-6 py-28 sm:px-10 sm:py-40">
        <div className="grid gap-16 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="lg:col-span-5">
            <p className="text-xs uppercase tracking-[0.2em] text-warm-grey">The Studio</p>
            <AnimatedHeading
              as="h2"
              className="mt-6 font-display text-3xl uppercase leading-[1.1] tracking-tight sm:text-5xl"
            >
              Bespoke Design, Rooted in Sustainability
            </AnimatedHeading>
            <div className="mt-8 h-px w-24 origin-left bg-border transition-transform duration-700 hover:scale-x-[1.4]" />
            <AnimatedParagraph className="mt-8 max-w-md text-warm-grey">{missionStatement}</AnimatedParagraph>
            <div className="mt-10 flex flex-wrap gap-x-3 gap-y-2">
              {aboutValues.map((value) => (
                <span
                  key={value}
                  className="border border-border px-4 py-2 text-xs uppercase tracking-[0.12em] text-warm-grey"
                >
                  {value}
                </span>
              ))}
            </div>
            <Link
              href="/about"
              data-cursor-hover
              className="mt-10 inline-block text-xs uppercase tracking-[0.2em] underline decoration-border underline-offset-8 transition-colors hover:decoration-charcoal"
            >
              Learn more about our ethos &rarr;
            </Link>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <div className="relative">
              <RevealImage
                image={placeholder("studio-preview", 1400, 1750)}
                alt="Inside the Four Seasons Architecture studio"
                className="aspect-[4/5] w-full"
              />
              <div className="absolute -bottom-6 -right-6 hidden h-32 w-32 border border-border bg-stone sm:block" />
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Featured projects */}
      <SectionWrapper className="bg-stone px-6 py-28 sm:px-10 sm:py-40">
        <div className="mx-auto max-w-[1600px]">
          <div className="mb-14 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-warm-grey">Portfolio</p>
              <AnimatedHeading as="h2" className="mt-4 font-display text-3xl uppercase tracking-tight sm:text-5xl">
                Featured Commissions
              </AnimatedHeading>
            </div>
            <Link
              href="/work"
              data-cursor-hover
              className="text-xs uppercase tracking-[0.2em] text-warm-grey transition-colors hover:text-charcoal"
            >
              View all projects &rarr;
            </Link>
          </div>

          <div className="columns-1 gap-8 sm:columns-2 lg:columns-3">
            {featuredProjects.map((project, i) => (
              <div key={project.slug} className="mb-10 break-inside-avoid">
                <ProjectCard project={project} index={i + 1} />
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* Horizontal gallery strip */}
      <HorizontalGallery images={galleryStrip} />

      {/* Philosophy quote */}
      <SectionWrapper className="bg-charcoal px-6 py-28 text-center sm:px-10 sm:py-40">
        <div className="mx-auto max-w-3xl">
          <p className="mb-10 text-xs uppercase tracking-[0.4em] text-white/50">Philosophy</p>
          <AnimatedHeading
            as="h2"
            className="font-display text-3xl italic leading-[1.15] text-white sm:text-5xl"
          >
            {missionStatement}
          </AnimatedHeading>
        </div>
      </SectionWrapper>

      {/* Philosophy detail */}
      <SectionWrapper className="mx-auto max-w-[1600px] px-6 py-28 sm:px-10 sm:py-40">
        <p className="text-xs uppercase tracking-[0.2em] text-warm-grey">Design Philosophy</p>
        <div className="mt-10 grid gap-16 lg:grid-cols-2 lg:gap-24">
          <div className="lg:sticky lg:top-32 lg:h-fit">
            <RevealImage
              image={placeholder("philosophy-main", 1400, 1750)}
              alt="Detail of natural material and light in a Four Seasons project"
              className="aspect-[4/5] w-full"
            />
          </div>
          <div className="flex flex-col gap-16 lg:gap-20">
            {philosophy.map((item, i) => (
              <div key={item.title}>
                <p className="text-xs uppercase tracking-[0.2em] text-warm-grey">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <AnimatedHeading
                  as="h3"
                  className="mt-4 font-display text-3xl uppercase leading-[1] tracking-tight sm:text-5xl"
                >
                  {item.title}
                </AnimatedHeading>
                <AnimatedParagraph className="mt-5 max-w-md text-warm-grey">{item.description}</AnimatedParagraph>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* Services */}
      <SectionWrapper id="services" className="mx-auto max-w-[1600px] px-6 py-28 sm:px-10 sm:py-40">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <AnimatedHeading as="h2" className="font-display text-3xl uppercase tracking-tight sm:text-5xl">
              Scope of Practice
            </AnimatedHeading>
            <div className="mt-8 h-px w-16 bg-border" />
            <p className="mt-8 max-w-sm text-warm-grey">
              From master planning to interior detailing, our full-service studio manages every nuance
              of the creative process.
            </p>
          </div>
          <div className="grid border-t border-border sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3">
            {services.map((service, i) => (
              <ServiceCard key={service.title} service={service} index={i} />
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* Process */}
      <section className="bg-stone py-8 sm:py-16">
        <div className="mx-auto max-w-[1600px] px-6 sm:px-10">
          <p className="text-xs uppercase tracking-[0.2em] text-warm-grey">Our Methodology</p>
          <AnimatedHeading as="h2" className="mt-4 font-display text-3xl uppercase tracking-tight sm:text-5xl">
            How We Work
          </AnimatedHeading>
        </div>
        <div id="process" className="mt-14">
          <ProcessTimeline />
        </div>
      </section>

      {/* Experience stats */}
      <SectionWrapper className="bg-stone px-6 py-28 sm:px-10 sm:py-32">
        <div className="mx-auto grid max-w-[1600px] grid-cols-2 gap-12 text-center sm:grid-cols-4">
          {experienceStats.map((stat) => (
            <div key={stat.label}>
              <p className="font-display text-4xl tracking-tight sm:text-5xl">{stat.value}</p>
              <p className="mt-3 text-xs uppercase tracking-[0.15em] text-warm-grey">{stat.label}</p>
            </div>
          ))}
        </div>
      </SectionWrapper>

      {/* Experience narrative */}
      <SectionWrapper className="mx-auto max-w-[1600px] px-6 py-28 sm:px-10 sm:py-40">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="text-xs uppercase tracking-[0.2em] text-warm-grey">Experience</p>
            <AnimatedHeading
              as="h2"
              className="mt-6 max-w-2xl font-display text-3xl uppercase leading-[1.1] tracking-tight sm:text-5xl"
            >
              Fifteen years of considered practice.
            </AnimatedHeading>
            <AnimatedParagraph className="mt-6 max-w-md text-warm-grey">
              Led by principal architect {principal.name}, the studio has designed more than forty
              completed projects across residential, commercial, hospitality, and public sectors —
              each shaped by the same close attention to site, material, and craft.
            </AnimatedParagraph>
          </div>
        </div>
      </SectionWrapper>

      {/* Testimonials */}
      <SectionWrapper className="mx-auto max-w-[1600px] px-6 pb-28 sm:px-10 sm:pb-40">
        <p className="mb-14 text-xs uppercase tracking-[0.2em] text-warm-grey">Testimonials</p>
        <Testimonials />
      </SectionWrapper>

      {/* Contact CTA */}
      <CTASection
        heading="Let’s Design Something Extraordinary"
        subheading="Every great achievement starts with a conversation. We invite you to share your vision with us."
        ctaLabel="Start a Conversation"
        ctaHref="/contact"
        imageSeed="home-cta"
      />
    </>
  );
}
