"use client";

import { motion } from "framer-motion";
import {
  CheckCircle2,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/brand-icon";
import { useState } from "react";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig } from "@/lib/site-data";

type FormState = {
  name: string;
  email: string;
  subject: string;
  projectType: string;
  timeline: string;
  budget: string;
  message: string;
};

type Errors = Partial<Record<keyof FormState, string>>;

const initial: FormState = {
  name: "",
  email: "",
  subject: "",
  projectType: "",
  timeline: "",
  budget: "",
  message: "",
};

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const projectTypes = [
  "Power BI Dashboard",
  "Data Modelling / DAX",
  "SQL Server Reporting",
  "Fabric / Power BI Service",
  "Report Maintenance",
  "Full-time Role",
  "Other",
];

const timelines = ["Immediately", "Within 2 weeks", "Within a month", "Just exploring"];

const budgets = [
  "Under ₹50k",
  "₹50k – ₹1.5L",
  "₹1.5L – ₹5L",
  "₹5L+",
  "Not decided",
];

function validate(values: FormState): Errors {
  const errors: Errors = {};
  if (!values.name.trim()) errors.name = "Please enter your name.";
  if (!values.email.trim()) errors.email = "Please enter your email.";
  else if (!emailRe.test(values.email.trim()))
    errors.email = "Please enter a valid email address.";
  if (!values.subject.trim()) errors.subject = "Please enter a subject.";
  if (values.message.trim().length < 20)
    errors.message = "Please add a little more detail (20 characters minimum).";
  return errors;
}

export function Contact() {
  const [values, setValues] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sent" | "error">("idle");
  const [message, setMessage] = useState("");

  function update(key: keyof FormState, value: string) {
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) {
      setErrors((e) => ({ ...e, [key]: undefined }));
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);

    if (Object.keys(found).length > 0) {
      setStatus("error");
      setMessage("Please correct the highlighted fields and try again.");
      return;
    }

    const subject = values.subject.trim();
    const body = [
      values.message.trim(),
      "",
      "— " + values.name.trim(),
      values.email.trim(),
      values.projectType ? "Project type: " + values.projectType : "",
      values.timeline ? "Timeline: " + values.timeline : "",
      values.budget ? "Budget: " + values.budget : "",
    ]
      .filter(Boolean)
      .join("\n");

    const href = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = href;

    setStatus("sent");
    setMessage(
      "Your email client should now be open with the message pre-filled — press send there to deliver it."
    );
    setValues(initial);
  }

  const inputBase =
    "w-full rounded-xl border bg-[var(--paper-card)] px-4 py-3 text-[14px] text-[var(--ink)] outline-none transition placeholder:text-[var(--ink-muted)] focus:border-[var(--lime)] focus:ring-2 focus:ring-[var(--lilac)]/50";

  const labelBase =
    "mb-2 block text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--ink-muted)]";

  return (
    <Section id="contact">
      <SectionHeading
        eyebrow="Contact"
        title="Let’s Build Something"
        description="Need a dashboard, a semantic model, or someone to take over an existing Power BI estate? Send a message or call directly."
      />

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        {/* Form */}
        <Reveal>
          <form
            onSubmit={handleSubmit}
            noValidate
            className="paper-frame relative overflow-hidden p-6 sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className={labelBase}>
                  Your Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={values.name}
                  onChange={(e) => update("name", e.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "name-error" : undefined}
                  placeholder="Jane Doe"
                  className={`${inputBase} ${
                    errors.name ? "border-rose-500" : "border-[var(--rule)]"
                  }`}
                />
                {errors.name ? (
                  <p id="name-error" className="mt-1.5 text-[12px] text-rose-400">
                    {errors.name}
                  </p>
                ) : null}
              </div>

              <div>
                <label htmlFor="email" className={labelBase}>
                  Email Address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={values.email}
                  onChange={(e) => update("email", e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  placeholder="you@company.com"
                  className={`${inputBase} ${
                    errors.email ? "border-rose-500" : "border-[var(--rule)]"
                  }`}
                />
                {errors.email ? (
                  <p id="email-error" className="mt-1.5 text-[12px] text-rose-400">
                    {errors.email}
                  </p>
                ) : null}
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="subject" className={labelBase}>
                Subject
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                value={values.subject}
                onChange={(e) => update("subject", e.target.value)}
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? "subject-error" : undefined}
                placeholder="Sales performance dashboard for FY26"
                className={`${inputBase} ${
                  errors.subject ? "border-rose-500" : "border-[var(--rule)]"
                }`}
              />
              {errors.subject ? (
                <p id="subject-error" className="mt-1.5 text-[12px] text-rose-400">
                  {errors.subject}
                </p>
              ) : null}
            </div>

            <div className="mt-5 grid gap-5 sm:grid-cols-3">
              <div>
                <label htmlFor="projectType" className={labelBase}>
                  Project Type
                </label>
                <select
                  id="projectType"
                  name="projectType"
                  value={values.projectType}
                  onChange={(e) => update("projectType", e.target.value)}
                  className={`${inputBase} appearance-none`}
                >
                  <option value="">Select…</option>
                  {projectTypes.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="timeline" className={labelBase}>
                  Timeline
                </label>
                <select
                  id="timeline"
                  name="timeline"
                  value={values.timeline}
                  onChange={(e) => update("timeline", e.target.value)}
                  className={`${inputBase} appearance-none`}
                >
                  <option value="">Select…</option>
                  {timelines.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="budget" className={labelBase}>
                  Budget
                </label>
                <select
                  id="budget"
                  name="budget"
                  value={values.budget}
                  onChange={(e) => update("budget", e.target.value)}
                  className={`${inputBase} appearance-none`}
                >
                  <option value="">Select…</option>
                  {budgets.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="message" className={labelBase}>
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={6}
                value={values.message}
                onChange={(e) => update("message", e.target.value)}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "message-error" : undefined}
                placeholder="Tell me about your data source, the reports you need and who will use them."
                className={`${inputBase} resize-y ${
                  errors.message ? "border-rose-500" : "border-[var(--rule)]"
                }`}
              />
              {errors.message ? (
                <p id="message-error" className="mt-1.5 text-[12px] text-rose-400">
                  {errors.message}
                </p>
              ) : null}
            </div>

            <motion.button
              type="submit"
              whileTap={{ scale: 0.97 }}
              className="group relative mt-6 inline-flex items-center justify-center gap-2.5 rounded-full bg-[var(--lime)] px-6 py-3.5 text-sm font-bold text-[var(--lime-ink)] transition hover:opacity-90"
            >
              <Send size={16} />
              <span>Send Message</span>
            </motion.button>

            <p className="mt-3.5 text-[12px] leading-relaxed text-[var(--ink-muted)]">
              No message is stored on this site. Submitting opens your own email
              client with the message ready to send.
            </p>

            <div aria-live="polite" className="mt-4 empty:mt-0">
              {status !== "idle" ? (
                <div
                  className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-[13px] ${
                    status === "sent"
                      ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                      : "border-rose-500/40 bg-rose-500/10 text-rose-300"
                  }`}
                >
                  {status === "sent" ? (
                    <CheckCircle2 size={16} className="mt-0.5 shrink-0" />
                  ) : (
                    <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-rose-500" />
                  )}
                  <span>{message}</span>
                </div>
              ) : null}
            </div>
          </form>
        </Reveal>

        {/* Direct channels */}
        <Reveal delay={0.1}>
          <div className="flex h-full flex-col gap-4">
            <a
              href={`mailto:${siteConfig.email}`}
              className="group relative overflow-hidden rounded-2xl border border-[var(--rule)] bg-[var(--paper-card)] p-6 transition hover:-translate-y-0.5 hover:border-[var(--lime)] hover:shadow-[var(--shadow-card)]"
            >
              <span
                aria-hidden="true"
                className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[var(--lilac)] opacity-50 blur-2xl"
              />
              <div className="relative flex items-center gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[var(--paper-deep)] text-[var(--lime)]">
                  <Mail size={20} />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--ink-muted)]">
                    Email
                  </p>
                  <p className="truncate font-display text-[15px] font-bold text-[var(--ink)]">
                    {siteConfig.email}
                  </p>
                </div>
              </div>
            </a>

            <a
              href={`tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`}
              className="group relative overflow-hidden rounded-2xl border border-[var(--rule)] bg-[var(--paper-card)] p-6 transition hover:-translate-y-0.5 hover:border-[var(--lime)] hover:shadow-[var(--shadow-card)]"
            >
              <span
                aria-hidden="true"
                className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[var(--lime)] opacity-30 blur-2xl"
              />
              <div className="relative flex items-center gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[var(--paper-deep)] text-[var(--lime)]">
                  <Phone size={20} />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--ink-muted)]">
                    Phone
                  </p>
                  <p className="truncate font-display text-[15px] font-bold text-[var(--ink)]">
                    {siteConfig.phoneDisplay}
                  </p>
                </div>
              </div>
            </a>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {[
                {
                  label: "LinkedIn",
                  href: siteConfig.linkedin,
                  icon: <LinkedinIcon size={18} />,
                  sub: "Professional profile",
                },
                {
                  label: "GitHub",
                  href: siteConfig.github,
                  icon: <GithubIcon size={18} />,
                  sub: "Code & dashboards",
                },
                {
                  label: "WhatsApp",
                  href: siteConfig.whatsapp,
                  icon: <MessageCircle size={18} />,
                  sub: "Quick chat",
                },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-2xl border border-[var(--rule-soft)] bg-[var(--paper)] p-5 transition hover:-translate-y-0.5 hover:border-[var(--lime)] hover:bg-[var(--paper-card)]"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-[var(--rule-soft)] bg-[var(--paper-card)] text-[var(--lime)] transition group-hover:scale-110">
                    {item.icon}
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--ink-muted)]">
                      {item.label}
                    </p>
                    <p className="truncate text-[14px] font-medium text-[var(--ink)]">
                      {item.sub}
                    </p>
                  </div>
                </a>
              ))}
            </div>

            <div className="mt-auto rounded-2xl border border-[var(--rule-soft)] bg-[var(--lime)] p-5">
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--lime-ink)] opacity-70" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[var(--lime-ink)]" />
                </span>
                <p className="text-[13.5px] font-bold text-[var(--lime-ink)]">
                  {siteConfig.availability.status}
                </p>
              </div>
              <p className="mt-1.5 text-[13px] text-[var(--lime-ink)]/85">
                {siteConfig.availability.detail}. Typical reply within one
                business day.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

export default Contact;