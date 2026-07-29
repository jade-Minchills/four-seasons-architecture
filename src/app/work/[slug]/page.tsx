import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import RevealImage from "@/components/RevealImage";
import AnimatedHeading from "@/components/AnimatedHeading";
import AnimatedParagraph from "@/components/AnimatedParagraph";
import SectionWrapper from "@/components/SectionWrapper";
import { getProject, getAdjacentProjects, projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const { previous, next } = getAdjacentProjects(slug);

  return (
    <div>
      <section className="relative flex h-[80vh] min-h-[520px] items-end overflow-hidden bg-charcoal">
        <Image
          src={project.heroImage.src}
          alt={`${project.title}, ${project.location}`}
          fill
          priority
          sizes="100vw"
          className="duotone object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/20" />
        <div className="relative z-10 mx-auto w-full max-w-[1600px] px-6 pb-14 sm:px-10 sm:pb-20">
          <Link
            href="/work"
            data-cursor-hover
            className="text-xs uppercase tracking-[0.2em] text-off-white/70 transition-colors hover:text-off-white"
          >
            &larr; All Projects
          </Link>
          <p className="mt-6 text-xs uppercase tracking-[0.2em] text-off-white/70">{project.category}</p>
          <AnimatedHeading
            as="h1"
            className="mt-4 max-w-3xl font-display text-4xl uppercase leading-[0.95] text-off-white sm:text-6xl lg:text-7xl"
          >
            {project.title}
          </AnimatedHeading>
        </div>
      </section>

      <section className="mx-auto max-w-[1600px] px-6 py-24 sm:px-10 sm:py-32">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-10">
          <aside className="border-t border-border pt-8 lg:sticky lg:top-32 lg:col-span-4 lg:h-fit">
            <p className="mb-10 text-xs uppercase tracking-[0.2em] text-warm-grey">Project Specifications</p>
            <dl className="space-y-8">
              <div>
                <dt className="text-xs uppercase tracking-[0.15em] text-warm-grey">Location</dt>
                <dd className="mt-2 font-display text-2xl">{project.location}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.15em] text-warm-grey">Completion</dt>
                <dd className="mt-2 font-display text-2xl">{project.year}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.15em] text-warm-grey">Client</dt>
                <dd className="mt-2 font-display text-2xl">{project.client}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.15em] text-warm-grey">Services</dt>
                <dd className="mt-2 font-display text-xl leading-snug">{project.services.join(", ")}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.15em] text-warm-grey">Total Area</dt>
                <dd className="mt-2 font-display text-2xl">{project.area}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.15em] text-warm-grey">Photography</dt>
                <dd className="mt-2">{project.photography}</dd>
              </div>
            </dl>
            <div className="mt-10 flex flex-wrap gap-3">
              <span className="border border-border px-4 py-2 text-[10px] uppercase tracking-[0.15em] text-warm-grey">
                {project.category}
              </span>
              {project.awards?.map((award) => (
                <span
                  key={award}
                  className="border border-border px-4 py-2 text-[10px] uppercase tracking-[0.15em] text-warm-grey"
                >
                  {award}
                </span>
              ))}
            </div>
          </aside>

          <div className="lg:col-span-8">
            <p className="mb-8 text-xs uppercase tracking-[0.2em] text-warm-grey">The Narrative</p>
            <AnimatedParagraph className="text-xl leading-relaxed text-charcoal sm:text-2xl">
              {project.summary}
            </AnimatedParagraph>
            <AnimatedParagraph delay={0.1} className="mt-8 max-w-2xl text-warm-grey">
              {project.description}
            </AnimatedParagraph>
          </div>
        </div>
      </section>

      {/* Bento gallery */}
      <section className="flex flex-col gap-8 px-6 pb-24 sm:gap-16 sm:px-10 sm:pb-32">
        {(() => {
          const groups: (typeof project.gallery)[] = [];
          for (let i = 0; i < project.gallery.length; ) {
            if (i % 3 === 0) {
              groups.push(project.gallery.slice(i, i + 1));
              i += 1;
            } else {
              groups.push(project.gallery.slice(i, i + 2));
              i += 2;
            }
          }
          return groups.map((group, gi) =>
            group.length === 1 ? (
              <RevealImage
                key={gi}
                image={group[0].image}
                alt={group[0].caption}
                className="mx-auto aspect-[16/9] w-full"
              />
            ) : (
              <div key={gi} className="mx-auto grid w-full gap-8 sm:grid-cols-2">
                {group.map((item, i) => (
                  <RevealImage key={i} image={item.image} alt={item.caption} className="aspect-square w-full" />
                ))}
              </div>
            )
          );
        })()}
      </section>

      {project.drawings.length > 0 && (
        <SectionWrapper className="border-t border-border bg-stone py-28 sm:py-40">
          <div className="mx-auto grid max-w-[1600px] gap-10 px-6 lg:grid-cols-12 lg:items-center sm:px-10">
            <div className="lg:col-span-5">
              <p className="mb-6 text-xs uppercase tracking-[0.2em] text-warm-grey">Technical Archive</p>
              <AnimatedHeading as="h3" className="font-display text-3xl uppercase tracking-tight sm:text-4xl">
                Permanence in Precision
              </AnimatedHeading>
              <div className="mt-10 flex flex-col">
                {project.drawings.map((item, i) => (
                  <div key={i} className="flex items-center justify-between border-b border-border py-4">
                    <span className="text-xs uppercase tracking-[0.15em]">{item.caption}</span>
                    <span className="text-warm-grey">&rarr;</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-7">
              <div className="relative aspect-[4/3] w-full overflow-hidden border border-border bg-white">
                <Image
                  src={project.drawings[0].image.src}
                  alt={project.drawings[0].caption}
                  fill
                  sizes="60vw"
                  className="object-cover opacity-80 mix-blend-multiply"
                />
              </div>
            </div>
          </div>
        </SectionWrapper>
      )}

      <section className="border-t border-border">
        <div className="mx-auto grid max-w-[1600px] grid-cols-1 sm:grid-cols-2">
          {previous && (
            <Link
              href={`/work/${previous.slug}`}
              data-cursor-hover
              className="group border-b border-border px-6 py-14 transition-colors hover:bg-white sm:border-b-0 sm:border-r sm:px-10"
            >
              <p className="text-xs uppercase tracking-[0.15em] text-warm-grey">Previous</p>
              <p className="mt-3 font-display text-2xl uppercase tracking-tight sm:text-3xl">
                {previous.title}
              </p>
            </Link>
          )}
          {next && (
            <Link
              href={`/work/${next.slug}`}
              data-cursor-hover
              className="group px-6 py-14 text-left transition-colors hover:bg-white sm:px-10 sm:text-right"
            >
              <p className="text-xs uppercase tracking-[0.15em] text-warm-grey">Next</p>
              <p className="mt-3 font-display text-2xl uppercase tracking-tight sm:text-3xl">{next.title}</p>
            </Link>
          )}
        </div>
      </section>
    </div>
  );
}
