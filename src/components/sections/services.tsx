"use client";

import { motion } from "framer-motion";
import {
  BarChart3,
  Database,
  Gauge,
  Layers,
  RefreshCw,
  ShieldCheck,
  Table2,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { services } from "@/lib/site-data";

const iconMap: Record<string, LucideIcon> = {
  dashboard: BarChart3,
  model: Layers,
  database: Database,
  powerquery: Table2,
  fabric: Workflow,
  security: ShieldCheck,
  gauge: Gauge,
  refresh: RefreshCw,
  table: Table2,
  workflow: Workflow,
};

export function Services() {
  return (
    <Section id="services" className="bg-[var(--paper-card)]">
      <SectionHeading
        eyebrow="Services"
        title="How I Can Help"
        description="End-to-end business intelligence delivery — from source-system SQL through to a deployed, secure, refresh-driven dashboard."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {services.map((service, i) => {
          const Icon = iconMap[service.icon] ?? BarChart3;
          return (
            <Reveal key={service.id} delay={(i % 5) * 0.06}>
              <motion.article
                whileHover={{ y: -6, rotate: (i % 2 === 0 ? -1 : 1) * 0.6 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--rule-soft)] bg-[var(--paper)] p-5 transition-colors duration-300 hover:border-[var(--lime)] hover:bg-[var(--paper-card)] hover:shadow-[var(--shadow-card)]"
              >
                <span
                  aria-hidden="true"
                  className="absolute -right-8 -top-8 h-20 w-20 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-40"
                  style={{ background: service.accent }}
                />

                <span
                  className="relative mb-4 grid h-11 w-11 place-items-center rounded-xl border border-[var(--rule-soft)] bg-[var(--paper-card)] transition-transform duration-500 group-hover:scale-110"
                  style={{ color: service.accent }}
                >
                  <Icon size={20} strokeWidth={1.8} />
                </span>

                <h3 className="relative mb-2 font-display text-[14.5px] font-bold leading-snug text-[var(--ink)]">
                  {service.title}
                </h3>
                <p className="relative text-[13px] leading-relaxed text-[var(--ink-muted)]">
                  {service.description}
                </p>

                <ul className="relative mt-3 space-y-1.5">
                  {service.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-2 text-[12px] leading-snug text-[var(--ink-dim)]"
                    >
                      <span
                        className="mt-[6px] h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ background: service.accent }}
                      />
                      {f}
                    </li>
                  ))}
                </ul>

                <span
                  aria-hidden="true"
                  className="relative mt-auto h-1 w-8 rounded-full bg-[var(--lime)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />
              </motion.article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

export default Services;