"use client";

import { motion } from "framer-motion";
import { createElement } from "react";

type Props = {
  children: string;
  as?: "h1" | "h2" | "h3" | "span";
  className?: string;
  delay?: number;
};

export default function AnimatedHeading({ children, as = "h2", className = "", delay = 0 }: Props) {
  const words = children.split(" ");

  return createElement(
    as,
    { className },
    words.map((word, i) => (
      <span key={i} className="inline-block overflow-hidden pb-[0.1em]">
        <motion.span
          className="inline-block"
          initial={{ y: "110%" }}
          whileInView={{ y: "0%" }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.85, delay: delay + i * 0.035, ease: [0.16, 1, 0.3, 1] }}
        >
          {word}
          {i < words.length - 1 ? " " : ""}
        </motion.span>
      </span>
    ))
  );
}
