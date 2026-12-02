"use client";

import { motion } from "framer-motion";
import { BarChart3, ExternalLink, Info, PieChart, TrendingUp } from "lucide-react";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { dashboards } from "@/lib/site-data";

/** Deterministic mini bar chart heights so the preview is stable per card. */
function barsFor(seed: string, count = 9): number[] {
  let h = 0;
  for (let i = 0; i < seed.length; i += 1) h = (h * 31 + seed.charCodeAt(i)) % 9973;
  const out: number[] = [];
  for (let i = 0; i < count; i += 1) {
    h = (h * 1103515245 + 12345) % 2147483648;
    out.push(28 + (h % 62));
  }
  return out;
}

export function Dashboards() {
  return (
    <Section id="dashboards">
      <SectionHeading
        eyebrow="Live Dashboards"
        title="Reports You Can Open"
        description="Real Power BI reports published from the Power BI Service. Some workspaces ask you to sign in with a Microsoft account before the report opens."
      />

      <div className="grid gap-5 sm:grid-cols-2">
        {dashboards.map((d, i) => (
          <Reveal key={d.id} delay={i * 0.07}>
            <motion.article
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 240, damping: 20 }}
              className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-[var(--rule-soft)] bg-[var(--paper-card)] transition-colors hover:border-[var(--lime)] hover:shadow-[var(--shadow-card-lift)]"
            >
              {/* Preview artwork */}
              <div
                className="relative h-44 overflow-hidden"
                style={{
                  background: `linear-gradient(135deg, ${d.gradient[0]}, ${d.gradient[1]})`,
                }}
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(255,255,255,0.35),transparent_58%)]" />
                <div className="absolute inset-0 grid-bg opacity-25" />

                <div className="absolute inset-x-0 bottom-0 flex h-24 items-end gap-1.5 px-5 pb-4">
                  {barsFor(d.id).map((h, bi) => (
                    <span
                      key={bi}
                      className="flex-1 rounded-t-sm bg-white/35 transition-all duration-500 group-hover:bg-white/55"
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>

                <span className="absolute left-5 top-5 rounded-full bg-black/30 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-sm">
                  {d.category}
                </span>
              </div>

              {/* Body */}
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-[17px] font-bold leading-snug text-[var(--ink)]">
                  {d.title}
                </h3>
                <p className="mt-2.5 text-[13.5px] leading-relaxed text-[var(--ink-muted)]">
                  {d.description}
                </p>

                <ul className="mt-4 flex flex-wrap gap-2">
                  {d.metrics.map((m) => (
                    <li
                      key={m}
                      className="rounded-full border border-[var(--rule)] bg-[var(--paper-tint)] px-3 py-1 font-mono text-[11px] text-[var(--ink-dim)]"
                    >
                      {m}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-6">
                  <a
                    href={d.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--lime)] px-4 py-2 text-[13px] font-semibold text-[var(--lime-ink)] transition hover:opacity-90"
                  >
                    <ExternalLink size={14} />
                    Open in Power BI
                  </a>
                  <span className="inline-flex items-center gap-1.5 text-[11.5px] text-[var(--ink-soft)]">
                    <Info size={13} />
                    May require sign-in
                  </span>
                </div>
              </div>
            </motion.article>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.1}>
        <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-[var(--rule-soft)] bg-[var(--paper)] p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3.5">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[var(--paper-deep)] text-[var(--lime)]">
              <BarChart3 size={19} />
            </span>
            <div>
              <p className="font-display text-[14.5px] font-bold text-[var(--ink)]">
                Built with Power BI Desktop &amp; the Power BI Service
              </p>
              <p className="mt-1 text-[13px] leading-relaxed text-[var(--ink-muted)]">
                Semantic models in DAX and Power Query, scheduled refresh via the
                on-premises gateway, and row-level security where required.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4 text-[var(--ink-soft)]">
            <TrendingUp size={18} />
            <PieChart size={18} />
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

export default Dashboards;