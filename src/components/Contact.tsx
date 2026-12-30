"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { siteConfig } from "@/data/portfolio";
import { useNotice } from "./MotionProvider";
import { SectionHeading } from "./SectionHeading";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string; // honeypot
}

type FieldErrors = Partial<Record<"name" | "email" | "subject" | "message", string>>;

type SubmitStatus =
  | { type: "idle" }
  | { type: "success"; text: string }
  | { type: "unconfigured"; text: string }
  | { type: "error"; text: string };

const INITIAL_FORM: FormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
  website: "",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(values: FormState): FieldErrors {
  const errors: FieldErrors = {};
  if (values.name.trim().length < 2) {
    errors.name = "Please enter your name (at least 2 characters).";
  }
  if (!EMAIL_RE.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (values.subject.trim().length < 3) {
    errors.subject = "Please enter a subject (at least 3 characters).";
  }
  if (values.message.trim().length < 10) {
    errors.message = "Please write a message of at least 10 characters.";
  }
  return errors;
}

export function Contact() {
  const { notify } = useNotice();
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<SubmitStatus>({ type: "idle" });
  const [copiedEmail, setCopiedEmail] = useState(false);

  const mailtoHref = useMemo(() => {
    const subject = form.subject.trim() || "Portfolio Inquiry";
    const bodyLines = [
      `Hi Govardhan,`,
      ``,
      form.message.trim() || "I'd love to connect with you regarding an opportunity.",
      ``,
      `—`,
      `Name: ${form.name.trim() || "(Your Name)"}`,
      `Email: ${form.email.trim() || "(Your Email)"}`,
    ];
    return `mailto:${siteConfig.social.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(bodyLines.join("\n"))}`;
  }, [form.email, form.message, form.name, form.subject]);

  const whatsappHref = useMemo(() => {
    const lines = [
      `Hi Govardhan,`,
      ``,
      `*Subject:* ${form.subject.trim() || "Portfolio Enquiry"}`,
      `*From:* ${form.name.trim() || "(Your Name)"} (${form.email.trim() || "No email"})`,
      ``,
      form.message.trim() || "I'd like to connect with you regarding an opportunity.",
    ];
    return `${siteConfig.social.whatsappUrl}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
  }, [form.email, form.message, form.name, form.subject]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.social.email);
      setCopiedEmail(true);
      notify("Email copied", siteConfig.social.email, "success");
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      notify("Copy failed", siteConfig.social.email, "warning");
    }
  };

  const handleCopyDraft = async () => {
    const draft = `To: ${siteConfig.social.email}\nSubject: ${form.subject}\nFrom: ${form.name} <${form.email}>\n\n${form.message}`;
    try {
      await navigator.clipboard.writeText(draft);
      notify("Message copied", "You can paste it directly into your email app.", "success");
    } catch {
      notify("Copy failed", "Please select and copy your message manually.", "warning");
    }
  };

  const handleSocialClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    label: string,
    url: string
  ) => {
    if (!url) {
      e.preventDefault();
      notify(
        `${label} URL not configured yet`,
        `Set NEXT_PUBLIC_${label.toUpperCase()}_URL in .env.local or update src/data/portfolio.ts.`,
        "info"
      );
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FieldErrors]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name as keyof FieldErrors];
        return next;
      });
    }
    if (status.type !== "idle") {
      setStatus({ type: "idle" });
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        type: "error",
        text: "Please review the highlighted fields before sending.",
      });
      return;
    }

    setSubmitting(true);
    setStatus({ type: "idle" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        configured?: boolean;
        message?: string;
        error?: string;
        fieldErrors?: FieldErrors;
      };

      if (response.ok && payload.ok) {
        setStatus({
          type: "success",
          text:
            payload.message ||
            "Your message has been delivered successfully. Thank you for reaching out!",
        });
        setForm(INITIAL_FORM);
        setErrors({});
        return;
      }

      if (payload.fieldErrors) {
        setErrors(payload.fieldErrors);
      }

      if (response.status === 503 || payload.configured === false) {
        setStatus({
          type: "unconfigured",
          text:
            payload.error ||
            "Server email delivery isn't configured yet. Your message was NOT sent automatically — please use the email app button below.",
        });
        return;
      }

      setStatus({
        type: "error",
        text:
          payload.error ||
          "Could not send your message right now. Please try using your email app below.",
      });
    } catch {
      setStatus({
        type: "error",
        text: "Network error while sending your message. Please try again or use your email app below.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const inputBase =
    "w-full rounded-xl border bg-slate-950/70 px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:border-cyan-400 focus:outline-none";

  return (
    <section id="contact" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Have a Project in Mind?"
          highlight="Let's Build Something Amazing."
          description={siteConfig.contactDescription}
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Direct contact info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-5 lg:col-span-5"
          >
            <div className="glass-card rounded-3xl p-6 sm:p-7">
              <h3 className="font-display text-xl font-bold text-white">
                Contact Information
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Open to entry-level Java Developer, Software Engineer, Backend
                Developer, and freelance web development opportunities.
              </p>

              <div className="mt-6 space-y-3.5">
                {/* Email */}
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-800/80 bg-slate-950/60 p-4 transition-colors hover:border-cyan-400/30">
                  <a
                    href={`mailto:${siteConfig.social.email}`}
                    className="flex min-w-0 items-center gap-3.5"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-500/10 text-cyan-300">
                      <Mail className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] text-slate-400 uppercase">
                        Email
                      </p>
                      <p className="truncate text-sm font-medium text-white">
                        {siteConfig.social.email}
                      </p>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900 text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-cyan-300"
                  >
                    {copiedEmail ? (
                      <Check className="h-4 w-4 text-emerald-400" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>

                {/* Phone */}
                <a
                  href={`tel:${siteConfig.social.phone.replace(/[^+\d]/g, "")}`}
                  className="flex items-center gap-3.5 rounded-2xl border border-slate-800/80 bg-slate-950/60 p-4 transition-colors hover:border-cyan-400/30"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-400/25 bg-blue-500/10 text-blue-300">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] text-slate-400 uppercase">
                      Phone
                    </p>
                    <p className="text-sm font-medium text-white">
                      {siteConfig.social.phone}
                    </p>
                  </div>
                </a>

                {/* Direct WhatsApp */}
                <a
                  href={siteConfig.social.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-2xl border border-emerald-400/25 bg-emerald-500/8 p-4 transition-colors hover:border-emerald-400/50 hover:bg-emerald-500/12"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-500/15 text-emerald-300">
                      <MessageCircle className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-mono text-[11px] text-emerald-300/80 uppercase">
                        WhatsApp
                      </p>
                      <p className="text-sm font-medium text-white">
                        Chat on WhatsApp
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 text-emerald-300" />
                </a>
              </div>

              {/* Social Profiles */}
              <div className="mt-6 border-t border-slate-800/80 pt-5">
                <p className="mb-3 font-mono text-xs tracking-wider text-slate-400 uppercase">
                  Connect Online
                </p>
                <div className="grid grid-cols-3 gap-2.5">
                  <a
                    href={siteConfig.social.linkedin || "#contact"}
                    target={siteConfig.social.linkedin ? "_blank" : undefined}
                    rel={
                      siteConfig.social.linkedin
                        ? "noopener noreferrer"
                        : undefined
                    }
                    onClick={(e) =>
                      handleSocialClick(
                        e,
                        "LinkedIn",
                        siteConfig.social.linkedin
                      )
                    }
                    className="btn-secondary flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-xs font-medium text-slate-200 hover:text-cyan-200 sm:text-sm"
                  >
                    <Linkedin className="h-4 w-4 text-cyan-400" />
                    <span>LinkedIn</span>
                  </a>

                  <a
                    href={siteConfig.social.github || "#contact"}
                    target={siteConfig.social.github ? "_blank" : undefined}
                    rel={
                      siteConfig.social.github
                        ? "noopener noreferrer"
                        : undefined
                    }
                    onClick={(e) =>
                      handleSocialClick(e, "GitHub", siteConfig.social.github)
                    }
                    className="btn-secondary flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-xs font-medium text-slate-200 hover:text-cyan-200 sm:text-sm"
                  >
                    <Github className="h-4 w-4 text-cyan-400" />
                    <span>GitHub</span>
                  </a>

                  <a
                    href={`mailto:${siteConfig.social.email}`}
                    className="btn-secondary flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-xs font-medium text-slate-200 hover:text-cyan-200 sm:text-sm"
                  >
                    <Mail className="h-4 w-4 text-cyan-400" />
                    <span>Email</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Functional Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="glass-card rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Honeypot field for bots */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={handleChange}
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-sm font-medium text-slate-200"
                  >
                    Name <span className="text-cyan-400">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    className={`${inputBase} ${
                      errors.name
                        ? "border-rose-500/70"
                        : "border-slate-700/80"
                    }`}
                  />
                  {errors.name ? (
                    <p
                      id="name-error"
                      className="mt-1.5 text-xs text-rose-400"
                    >
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-sm font-medium text-slate-200"
                  >
                    Email <span className="text-cyan-400">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    className={`${inputBase} ${
                      errors.email
                        ? "border-rose-500/70"
                        : "border-slate-700/80"
                    }`}
                  />
                  {errors.email ? (
                    <p
                      id="email-error"
                      className="mt-1.5 text-xs text-rose-400"
                    >
                      {errors.email}
                    </p>
                  ) : null}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-sm font-medium text-slate-200"
                >
                  Subject <span className="text-cyan-400">*</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Job opportunity, collaboration, or project idea"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={
                    errors.subject ? "subject-error" : undefined
                  }
                  className={`${inputBase} ${
                    errors.subject
                      ? "border-rose-500/70"
                      : "border-slate-700/80"
                  }`}
                />
                {errors.subject ? (
                  <p
                    id="subject-error"
                    className="mt-1.5 text-xs text-rose-400"
                  >
                    {errors.subject}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-sm font-medium text-slate-200"
                >
                  Message <span className="text-cyan-400">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me a little about the role, project, or idea..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? "message-error" : undefined
                  }
                  className={`${inputBase} resize-y ${
                    errors.message
                      ? "border-rose-500/70"
                      : "border-slate-700/80"
                  }`}
                />
                {errors.message ? (
                  <p
                    id="message-error"
                    className="mt-1.5 text-xs text-rose-400"
                  >
                    {errors.message}
                  </p>
                ) : null}
              </div>

              {/* Honest Submission Status Feedback */}
              {status.type === "success" ? (
                <div
                  role="status"
                  className="flex items-start gap-3 rounded-2xl border border-emerald-400/35 bg-emerald-500/10 p-4 text-sm text-emerald-100"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                  <p>{status.text}</p>
                </div>
              ) : null}

              {status.type === "unconfigured" ? (
                <div
                  role="alert"
                  className="space-y-3 rounded-2xl border border-amber-400/35 bg-amber-500/10 p-4 text-sm text-amber-100"
                >
                  <div className="flex items-start gap-3">
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
                    <p className="leading-relaxed">{status.text}</p>
                  </div>
                  <div className="flex flex-wrap gap-2.5 pl-8">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/40 bg-emerald-500/15 px-3.5 py-2 text-xs font-semibold text-emerald-100 transition-colors hover:bg-emerald-500/25"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      Send via WhatsApp
                    </a>
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300/40 bg-amber-400/15 px-3.5 py-2 text-xs font-semibold text-amber-100 transition-colors hover:bg-amber-400/25"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Open in Email App
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyDraft}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-600/80 bg-slate-900/80 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/40"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      Copy Message
                    </button>
                  </div>
                </div>
              ) : null}

              {status.type === "error" ? (
                <div
                  role="alert"
                  className="flex flex-col gap-2.5 rounded-2xl border border-rose-400/35 bg-rose-500/10 p-4 text-sm text-rose-100"
                >
                  <div className="flex items-start gap-3">
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" />
                    <p>{status.text}</p>
                  </div>
                  {!Object.keys(errors).length ? (
                    <div className="pl-8">
                      <a
                        href={mailtoHref}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-cyan-300 underline-offset-2 hover:underline"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        Send via Email App instead
                      </a>
                    </div>
                  ) : null}
                </div>
              ) : null}

              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-primary inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-65 sm:text-base"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4.5 w-4.5 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4.5 w-4.5" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>

                <div className="flex flex-wrap items-center justify-center gap-4">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 text-xs font-medium text-emerald-300 transition-colors hover:text-emerald-200"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>Send via WhatsApp</span>
                  </a>
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center justify-center gap-1.5 text-xs font-medium text-slate-400 transition-colors hover:text-cyan-300"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>Or email directly</span>
                  </a>
                </div>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
