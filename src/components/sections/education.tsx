"use client";

import { motion } from "framer-motion";
import { GraduationCap, School } from "lucide-react";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { education } from "@/lib/site-data";

export function Education() {
  return (
    <Section id="education" className="bg-[var(--paper-card)]">
      <SectionHeading
        eyebrow="Education"
        title="Academic Foundation"
        description="Engineering fundamentals that underpin every model, measure and dashboard I build."
      />

      <div className="mx-auto grid max-w-4xl gap-5">
        {education.map((item, i) => (
          <Reveal key={item.id} delay={i * 0.08}>
            <motion.article
              whileHover={{ y: -5, rotate: -0.4 }}
              transition={{ type: "spring", stiffness: 240, damping: 20 }}
              className="paper-frame relative overflow-hidden p-7 transition-shadow hover:shadow-[var(--shadow-card-lift)] sm:p-8"
            >
              <span
                aria-hidden="true"
                className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[var(--lilac)] opacity-40 blur-3xl"
              />

              <div className="relative flex flex-col gap-5 sm:flex-row sm:items-start">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-[var(--paper-deep)] text-[var(--lime)] shadow-[var(--shadow-frame)]">
                  <GraduationCap size={24} strokeWidth={1.7} />
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <h3 className="font-display text-lg font-extrabold leading-tight text-[var(--ink)] sm:text-xl">
                      {item.degree}
                    </h3>
                    {item.score ? (
                      <span className="rounded-full border border-[var(--lime)]/50 bg-[var(--lime)]/10 px-3 py-1 text-[11px] font-bold text-[var(--lime)]">
                        {item.score}
                      </span>
                    ) : null}
                  </div>

                  {item.field ? (
                    <p className="mt-1 text-[15px] font-semibold text-[var(--lilac-deep)]">
                      {item.field}
                    </p>
                  ) : null}

                  <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13.5px] text-[var(--ink-muted)]">
                    <span className="inline-flex items-center gap-2">
                      <School size={15} className="text-[var(--lime)]" />
                      {item.institution}
                    </span>
                    {item.year ? (
                      <span className="inline-flex items-center gap-2">
                        <GraduationCap size={15} className="text-[var(--lime)]" />
                        {item.year}
                      </span>
                    ) : null}
                  </div>
                </div>
              </div>
            </motion.article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export default Education;