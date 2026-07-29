"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import type { Project } from "@/data/projects";

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  const ratio = project.heroImage.width / project.heroImage.height;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link href={`/work/${project.slug}`} className="group block" data-cursor-hover>
        <div className="relative overflow-hidden bg-stone" style={{ aspectRatio: ratio }}>
          <Image
            src={project.heroImage.src}
            alt={`${project.title}, ${project.location}`}
            fill
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="duotone object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
          />
          <span className="absolute left-5 top-5 font-display text-xs tracking-[0.2em] text-off-white opacity-0 drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)] transition-opacity duration-500 group-hover:opacity-100">
            {String(index).padStart(2, "0")}
          </span>
        </div>
        <div className="mt-5 flex items-baseline justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.15em] text-warm-grey">
              {project.category} &middot; {project.location}
            </p>
            <p className="mt-2 font-display text-lg uppercase tracking-tight transition-all group-hover:underline group-hover:underline-offset-8 sm:text-xl">
              {project.title}
            </p>
          </div>
          <p className="shrink-0 text-xs uppercase tracking-[0.15em] text-warm-grey">{project.year}</p>
        </div>
      </Link>
    </motion.div>
  );
}
