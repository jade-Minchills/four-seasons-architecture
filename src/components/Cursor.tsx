"use client";

import { useEffect, useRef, useState } from "react";

export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const move = (e: MouseEvent) => {
      dotRef.current?.style.setProperty(
        "transform",
        `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`
      );
    };
    const over = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      setHovering(Boolean(target?.closest("[data-cursor-hover]")));
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
    };
  }, []);

  return (
    <div
      ref={dotRef}
      aria-hidden
      className={`pointer-events-none fixed left-0 top-0 z-[100] hidden rounded-full mix-blend-difference bg-white transition-[width,height] duration-300 ease-out [@media(pointer:fine)_and_(prefers-reduced-motion:no-preference)]:block ${
        hovering ? "h-12 w-12" : "h-2 w-2"
      }`}
    />
  );
}
