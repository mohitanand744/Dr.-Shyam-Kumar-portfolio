"use client";

import { FadeIn } from "@/components/MotionPrimitives";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  tone?: "light" | "dark";
  /** id of the h2, so the section can use aria-labelledby */
  id?: string;
}

export default function SectionHeading({ eyebrow, title, description, align = "center", tone = "light", id }: SectionHeadingProps) {
  const centered = align === "center";
  const dark = tone === "dark";
  return (
    <FadeIn className={`${centered ? "text-center mx-auto" : ""} max-w-3xl mb-12 md:mb-16`}>
      <p className={`inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.15em] mb-3 ${dark ? "text-accent-300" : "text-accent-700"}`}>
        <span className={`h-0.5 w-6 rounded-full ${dark ? "bg-accent-300" : "bg-accent-500"}`} aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 id={id} className={`text-3xl md:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight leading-tight mb-4 ${dark ? "text-white" : "text-primary-950"}`}>
        {title}
      </h2>
      {description && <p className={`text-lg leading-relaxed ${dark ? "text-primary-100" : "text-slate-600"}`}>{description}</p>}
    </FadeIn>
  );
}
