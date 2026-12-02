"use client";

import { motion } from "framer-motion";
import { Award, BadgeCheck, GraduationCap } from "lucide-react";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { certifications } from "@/lib/site-data";

export function Certifications() {
  return (
    <Section id="certifications">
      <SectionHeading
        eyebrow="Certifications"
        title="Verified Learning"
        description="Structured, project-based training in business intelligence, SQL and applied machine learning."
      />

      <div className="grid gap-5 md:grid-cols-2">
        {certifications.map((c, i) => (
          <Reveal key={c.id} delay={i * 0.08}>
            <motion.article
              whileHover={{ y: -6, rotate: -0.4 }}
              transition={{ type: "spring", stiffness: 240, damping: 20 }}
              className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-[var(--rule-soft)] bg-[var(--paper-card)] p-7 transition-colors hover:border-[var(--lime)] hover:shadow-[var(--shadow-card-lift)]"
            >
              <span
                aria-hidden="true"
                className="absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-40"
                style={{ background: c.accent }}
              />

              <div className="relative flex items-start gap-4">
                <span
                  className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl"
                  style={{
                    background: `color-mix(in srgb, ${c.accent} 18%, transparent)`,
                    color: c.accent,
                  }}
                >
                  <Award size={22} strokeWidth={1.8} />
                </span>

                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--ink-soft)]">
                    {c.issuer}
                  </p>
                  <h3 className="mt-1.5 font-display text-[17px] font-bold leading-snug text-[var(--ink)]">
                    {c.title}
                  </h3>
                </div>
              </div>

              <p className="relative mt-4 flex-1 text-[13.5px] leading-relaxed text-[var(--ink-muted)]">
                {c.focus}
              </p>

              <div className="relative mt-6 flex items-center gap-4 border-t border-[var(--rule-soft)] pt-4">
                <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[var(--ink-dim)]">
                  <BadgeCheck size={15} className="text-[var(--lime)]" />
                  Certificate earned
                </span>
                <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[var(--ink-dim)]">
                  <GraduationCap size={15} className="text-[var(--lilac-deep)]" />
                  {c.issuer}
                </span>
              </div>
            </motion.article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export default Certifications;