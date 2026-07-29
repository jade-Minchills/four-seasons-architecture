"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { placeholder } from "@/lib/images";
import { testimonials } from "@/data/testimonials";

export default function Testimonials() {
  const items = testimonials.slice(0, 2);

  return (
    <div className="flex flex-col gap-20 sm:gap-28">
      {items.map((testimonial, i) => (
        <div key={testimonial.name} className="grid gap-10 sm:grid-cols-2 sm:items-center sm:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className={`relative aspect-square overflow-hidden bg-stone ${i % 2 === 1 ? "sm:order-2" : ""}`}
          >
            <Image
              src={placeholder(`testimonial-${i}`, 900, 900).src}
              alt=""
              fill
              sizes="(min-width: 640px) 45vw, 90vw"
              className="duotone object-cover"
            />
          </motion.div>
          <motion.figure
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="mb-6 font-display text-6xl leading-none text-stone-dark">&ldquo;</p>
            <blockquote className="font-display text-xl italic leading-relaxed tracking-tight text-charcoal sm:text-2xl">
              {testimonial.quote}
            </blockquote>
            <figcaption className="mt-8 flex items-center gap-4">
              <span className="h-px w-12 bg-charcoal" />
              <span className="text-xs uppercase tracking-[0.15em] text-warm-grey">
                {testimonial.name} &middot; {testimonial.role}
              </span>
            </figcaption>
          </motion.figure>
        </div>
      ))}
    </div>
  );
}
