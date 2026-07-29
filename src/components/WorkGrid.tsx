"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ProjectCard from "@/components/ProjectCard";
import { categories, type Project, type ProjectCategory } from "@/data/projects";

type Filter = "All" | ProjectCategory;

export default function WorkGrid({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const filters: Filter[] = ["All", ...categories];

  const filtered = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.category === filter)),
    [filter, projects]
  );

  return (
    <div>
      <div
        className="sticky top-[73px] z-30 mb-14 flex gap-8 overflow-x-auto border-b border-border bg-off-white/95 py-6 no-scrollbar backdrop-blur-md"
        role="group"
        aria-label="Filter projects by category"
      >
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            aria-pressed={filter === f}
            data-cursor-hover
            className={`relative shrink-0 whitespace-nowrap pb-2 text-xs uppercase tracking-[0.15em] transition-colors ${
              filter === f ? "text-charcoal" : "text-warm-grey hover:text-charcoal"
            }`}
          >
            <span className="relative z-10">{f}</span>
            {filter === f && (
              <motion.span
                layoutId="work-filter-active"
                className="absolute inset-x-0 -bottom-px h-[2px] bg-charcoal"
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              />
            )}
          </button>
        ))}
      </div>

      <motion.div layout className="columns-1 gap-8 sm:columns-2 lg:columns-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((project, i) => (
            <motion.div
              key={project.slug}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="mb-10 break-inside-avoid"
            >
              <ProjectCard project={project} index={i + 1} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
