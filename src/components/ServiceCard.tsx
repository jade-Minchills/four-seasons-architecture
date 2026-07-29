"use client";

import { motion } from "framer-motion";
import type { Service } from "@/data/services";

export default function ServiceCard({ service, index }: { service: Service; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -6 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.7, delay: (index % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="border-t border-border px-6 py-8 transition-colors hover:bg-white sm:px-8"
    >
      <p className="text-xs uppercase tracking-[0.2em] text-warm-grey">{String(index + 1).padStart(2, "0")}</p>
      <h3 className="mt-4 font-display text-xl uppercase tracking-tight sm:text-2xl">{service.title}</h3>
      <p className="mt-3 max-w-sm text-sm text-warm-grey">{service.description}</p>
    </motion.div>
  );
}
