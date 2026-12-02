"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { TechIcon } from "@/components/tech-icon";
import { skillGroups, type Proficiency } from "@/lib/site-data";

const levelPercent: Record<Proficiency, number> = {
  Advanced: 92,
  Proficient: 76,
  Working: 58,
};

const levelBadge: Record<Proficiency, string> = {
  Advanced: "border-[var(--lime)]/50 text-[var(--lime)] bg-[var(--lime)]/10",
  Proficient: "border-[var(--lilac-deep)]/50 text-[var(--lilac-deep)] bg-[var(--lilac)]/10",
  Working: "border-[var(--rule)] text-[var(--ink-muted)] bg-[var(--paper-tint)]",
};

export function Skills() {
  return (
    <Section id="skills">
      <SectionHeading
        eyebrow="Skills & Technologies"
        title="The BI Stack I Build With"
        description="Power BI and SQL Server depth, plus the Fabric and modelling skills that keep reports fast, secure and trustworthy."
      />

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {skillGroups.map((group, gi) => (
          <Reveal key={group.id} delay={gi * 0.06}>
            <motion.article
              whileHover={{ y: -6, rotate: -0.4 }}
              transition={{ type: "spring", stiffness: 240, damping: 20 }}
              className="group relative h-full overflow-hidden rounded-3xl border border-[var(--rule-soft)] bg-[var(--paper-card)] p-6 transition-colors hover:border-[var(--lime)] hover:shadow-[var(--shadow-card-lift)]"
            >
              <span
                aria-hidden="true"
                className="absolute -right-8 -top-8 h-28 w-28 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-50"
                style={{ background: group.accent }}
              />

              <div className="relative mb-5 flex items-center gap-3">
                <span
                  className="h-7 w-1.5 rounded-full"
                  style={{ background: group.accent }}
                />
                <h3 className="font-display text-[16px] font-bold text-[var(--ink)]">
                  {group.title}
                </h3>
                <span className="ml-auto rounded-full bg-[var(--paper-tint)] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--ink-muted)]">
                  {group.skills.length}
                </span>
              </div>

              <ul className="relative grid gap-2.5">
                {group.skills.map((skill, si) => (
                  <motion.li
                    key={skill.name}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ delay: 0.05 * si, duration: 0.45 }}
                    className="rounded-xl border border-[var(--rule-soft)] bg-[var(--paper)] px-3 py-2.5 transition hover:-translate-y-0.5 hover:border-[var(--lime)] hover:bg-[var(--paper-card)]"
                  >
                    <div className="flex items-center gap-2.5">
                      <TechIcon
                        name={skill.icon}
                        color={skill.color}
                        className="h-[18px] w-[18px] shrink-0"
                      />
                      <span className="flex-1 text-[12.5px] font-medium leading-tight text-[var(--ink-dim)]">
                        {skill.name}
                      </span>
                      <span
                        className={`rounded-full border px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-[0.08em] ${levelBadge[skill.level]}`}
                      >
                        {skill.level}
                      </span>
                    </div>
                    <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-[var(--paper-tint)]">
                      <motion.span
                        initial={{ width: 0 }}
                        whileInView={{ width: `${levelPercent[skill.level]}%` }}
                        viewport={{ once: true, amount: 0.6 }}
                        transition={{ duration: 0.9, delay: 0.08 * si, ease: [0.22, 0.9, 0.3, 1] }}
                        className="block h-full rounded-full"
                        style={{ background: skill.color ?? group.accent }}
                      />
                    </div>
                  </motion.li>
                ))}
              </ul>
            </motion.article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export default Skills;