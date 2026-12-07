"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Pause,
  Play,
} from "lucide-react";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { DashboardArt } from "@/components/dashboard-art";
import { dashboards, projects } from "@/lib/site-data";

export function Projects() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [tab, setTab] = useState<"preview" | "details">("preview");
  const total = projects.length;

  const go = useCallback(
    (dir: number) => setIndex((i) => (i + dir + total) % total),
    [total]
  );

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % total), 6000);
    return () => clearInterval(t);
  }, [playing, total]);

  const project = projects[index];

  const dashboard = useMemo(
    () =>
      project.dashboardId
        ? dashboards.find((d) => d.id === project.dashboardId) ?? null
        : null,
    [project.dashboardId]
  );

  return (
    <Section id="projects" className="bg-[var(--paper-card)]">
      <SectionHeading
        eyebrow="Featured Projects"
        title="Selected Work"
        description="Payment, manufacturing, sales and finance reporting — modelled, measured and deployed through the Power BI Service."
      />

      {/* Browser window */}
      <div className="paper-frame overflow-hidden">
        {/* Chrome */}
        <div className="flex items-center gap-4 border-b border-[var(--rule-soft)] bg-[var(--paper-tint)] px-4 py-3">
          <div className="flex gap-2">
            {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
              <button
                key={c}
                type="button"
                aria-label="Window control"
                className="h-3 w-3 rounded-full transition hover:scale-125"
                style={{ backgroundColor: c }}
              />
            ))}
          </div>

          <div className="flex flex-1 items-center justify-center">
            <div className="flex w-full max-w-sm items-center gap-2 rounded-full border border-[var(--rule-soft)] bg-[var(--paper-card)] px-3 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--ink-muted)]" />
              <AnimatePresence mode="wait">
                <motion.span
                  key={project.id}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.3 }}
                  className="truncate font-mono text-[11px] text-[var(--ink-dim)]"
                >
                  app.powerbi.com/{project.id}
                </motion.span>
              </AnimatePresence>
              <span className="ml-auto h-1.5 w-1.5 shrink-0 animate-pulse rounded-full bg-[var(--lime)]" />
            </div>
          </div>

          <div className="hidden w-[124px] shrink-0 items-center justify-end gap-1.5 sm:flex">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous project"
              className="grid h-8 w-8 place-items-center rounded-full border border-[var(--rule-soft)] bg-[var(--paper-card)] text-[var(--ink)] transition hover:border-[var(--lime)]"
            >
              <ChevronLeft size={15} />
            </button>
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? "Pause slideshow" : "Play slideshow"}
              className="grid h-8 w-8 place-items-center rounded-full border border-[var(--rule-soft)] bg-[var(--paper-card)] text-[var(--ink)] transition hover:border-[var(--lime)]"
            >
              {playing ? <Pause size={13} /> : <Play size={13} />}
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next project"
              className="grid h-8 w-8 place-items-center rounded-full border border-[var(--rule-soft)] bg-[var(--paper-card)] text-[var(--ink)] transition hover:border-[var(--lime)]"
            >
              <ChevronRight size={15} />
            </button>
          </div>
        </div>

        {/* Screen */}
        <div className="relative h-[320px] w-full overflow-hidden bg-[var(--paper)] sm:h-auto sm:aspect-[16/9]">
          <AnimatePresence mode="wait">
            <motion.div
              key={project.id}
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.99 }}
              transition={{ duration: 0.55, ease: [0.22, 0.9, 0.3, 1] }}
              className="absolute inset-0"
            >
              <div
                className="absolute inset-0"
                style={{
                  background: `linear-gradient(135deg, ${project.gradient[0]}, ${project.gradient[1]})`,
                }}
              />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_28%_18%,rgba(255,255,255,0.35),transparent_58%)]" />
              <div className="absolute inset-0 grid-bg opacity-20" />

              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 px-6 pb-9 text-center sm:flex-row sm:items-center sm:gap-6 sm:px-10 sm:pb-0 sm:text-left">
                <div className="order-2 flex flex-col items-center gap-2 sm:order-1 sm:flex-1 sm:items-start sm:gap-4">
                  <span className="rounded-full bg-black/30 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-sm">
                    {project.category}
                  </span>
                  <h3
                    className="font-display text-[1.3rem] font-extrabold leading-tight drop-shadow sm:text-[2.4rem]"
                    style={{ color: "#ffffff" }}
                  >
                    {project.title}
                  </h3>
                  <ul className="flex flex-wrap justify-center gap-2 sm:justify-start">
                    {project.stack.map((s) => (
                      <li
                        key={s}
                        className="rounded-full border border-white/25 bg-black/20 px-2.5 py-1 font-mono text-[10px] text-white/90 backdrop-blur-sm"
                      >
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="order-1 h-[38%] w-full sm:order-2 sm:h-full sm:w-[52%]">
                  <DashboardArt
                    id={project.dashboardId ?? project.id}
                    gradient={project.gradient}
                  />
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Progress dots */}
          <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-1.5">
            {projects.map((p, i) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show ${p.title}`}
                aria-current={i === index}
                className="h-1.5 rounded-full transition-all"
                style={{
                  width: i === index ? 22 : 7,
                  backgroundColor:
                    i === index ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0.45)",
                }}
              />
            ))}
          </div>
        </div>

        {/* Detail bar */}
        <div className="border-t border-[var(--rule-soft)] bg-[var(--paper-frame)] p-5 sm:p-7">
          <div className="mb-5 flex items-center gap-1 self-start rounded-full bg-[var(--paper-tint)] p-1">
            {(["preview", "details"] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTab(t)}
                className="rounded-full px-4 py-1.5 text-[12px] font-semibold capitalize transition"
                style={
                  tab === t
                    ? { background: "var(--paper-card)", color: "var(--ink)" }
                    : { color: "var(--ink-muted)" }
                }
              >
                {t}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {tab === "preview" ? (
              <motion.div
                key="p"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28 }}
                className="max-w-3xl"
              >
                <p className="text-[15px] leading-relaxed text-[var(--ink-dim)]">
                  {project.description}
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.insights.map((chip) => (
                    <li
                      key={chip}
                      className="rounded-full border border-[var(--rule)] bg-[var(--paper-tint)] px-3 py-1 font-mono text-[11px] text-[var(--ink-dim)]"
                    >
                      {chip}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ) : (
              <motion.div
                key="d"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28 }}
                className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between"
              >
                <div className="max-w-2xl">
                  <p className="text-[15px] leading-relaxed text-[var(--ink-dim)]">
                    {project.description}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {project.stack.map((s) => (
                      <li
                        key={s}
                        className="rounded-full border border-[var(--rule)] bg-[var(--paper-tint)] px-3 py-1 font-mono text-[11px] text-[var(--ink-dim)]"
                      >
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2.5">
                  {dashboard ? (
                    <a
                      href={dashboard.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[var(--lime)] px-4 py-2 text-[13px] font-semibold text-[var(--lime-ink)] transition hover:opacity-90"
                    >
                      <ExternalLink size={14} />
                      Open dashboard
                    </a>
                  ) : project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[var(--lime)] px-4 py-2 text-[13px] font-semibold text-[var(--lime-ink)] transition hover:opacity-90"
                    >
                      <ExternalLink size={14} />
                      View details
                    </a>
                  ) : (
                    <span
                      className="inline-flex items-center gap-2 rounded-full border border-dashed border-[var(--ink-muted)] px-4 py-2 text-[13px] font-semibold text-[var(--ink-muted)]"
                      title="Add a live URL in src/lib/site-data.ts"
                    >
                      Link coming soon
                    </span>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Dock */}
      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {projects.map((p, i) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setIndex(i)}
            aria-current={i === index}
            className="group rounded-2xl border p-4 text-left transition"
            style={{
              borderColor:
                i === index ? "var(--lime)" : "var(--rule-soft)",
              background:
                i === index ? "var(--paper-card)" : "var(--paper)",
              boxShadow: i === index ? "var(--shadow-card)" : "none",
            }}
          >
            <span
              aria-hidden="true"
              className="mb-3 block h-1.5 w-10 rounded-full"
              style={{
                background: `linear-gradient(90deg, ${p.gradient[0]}, ${p.gradient[1]})`,
              }}
            />
            <span className="block font-display text-[14px] font-bold leading-snug text-[var(--ink)]">
              {p.title}
            </span>
            <span className="mt-1 block text-[11px] text-[var(--ink-muted)]">
              {p.category}
            </span>
          </button>
        ))}
      </div>
    </Section>
  );
}

export default Projects;