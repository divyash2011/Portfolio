"use client";

import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/Atoms";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { site } from "@/lib/data";

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error" | "configuration">("idle");

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name || "Anonymous"} (${form.email || "no email provided"})`
    );
    const endpoint = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT;
    if (!endpoint) {
      setStatus("configuration");
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, _source: body }),
      });
      if (!response.ok) throw new Error("Form submission failed");

      setForm({ name: "", email: "", subject: "", message: "" });
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-heading" className="bg-bg-primary py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal>
          <h2 id="contact-heading" className="sr-only">
            Contact
          </h2>
          <SectionHeading eyebrow="Get In Touch" title="Let's Build Something" />
        </Reveal>

        <div className="mt-16 grid gap-14 md:grid-cols-12 md:gap-10">
          <Reveal className="md:col-span-5">
            <p className="max-w-sm text-text-soft">
              Open to internships, collaborations, and opportunities as a software engineer. Reach out and
              I&rsquo;ll get back to you as soon as I can.
            </p>

            <ul className="mt-10 space-y-5">
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="group flex items-center gap-4 text-text-primary transition-colors hover:text-accent"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 transition-colors group-hover:border-accent">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  {site.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${site.phone.replace(/\s+/g, "")}`}
                  className="group flex items-center gap-4 text-text-primary transition-colors hover:text-accent"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 transition-colors group-hover:border-accent">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  {site.phone}
                </a>
              </li>
              <li className="flex items-center gap-4 text-text-primary">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                {site.location}
              </li>
            </ul>

            <div className="mt-10 flex gap-4">
              <SocialIcon href={site.github} label="GitHub profile" icon={GithubIcon} />
              <SocialIcon href={site.linkedin} label="LinkedIn profile" icon={LinkedinIcon} />
            </div>
          </Reveal>

          <Reveal delay={0.12} className="md:col-span-7">
            <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2" noValidate>
              <Field
                label="Name"
                name="name"
                value={form.name}
                onChange={handleChange}
                autoComplete="name"
                required
              />
              <Field
                label="Email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                autoComplete="email"
                required
              />
              <Field
                label="Subject"
                name="subject"
                value={form.subject}
                onChange={handleChange}
                className="sm:col-span-2"
              />
              <div className="sm:col-span-2">
                <label htmlFor="message" className="mb-2 block text-xs uppercase tracking-[0.15em] text-text-muted">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-white/15 bg-bg-tertiary px-4 py-3 text-text-primary outline-none transition-colors focus:border-accent"
                />
              </div>

              <div className="sm:col-span-2">
                <motion.button
                  type="submit"
                  disabled={status === "sending"}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3 text-xs font-medium uppercase tracking-[0.15em] text-white transition-colors hover:brightness-110 disabled:cursor-wait disabled:opacity-70"
                >
                  {status === "sending" ? "Sending..." : "Send Message"}
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                </motion.button>
                <FormStatus status={status} />
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function FormStatus({ status }: { status: "idle" | "sending" | "success" | "error" | "configuration" }) {
  if (status === "success") {
    return <p className="mt-3 text-xs text-emerald-400">Thanks — your message has been sent.</p>;
  }
  if (status === "error") {
    return <p className="mt-3 text-xs text-red-400">Message could not be sent. Please try again or email {site.email}.</p>;
  }
  if (status === "configuration") {
    return <p className="mt-3 text-xs text-amber-400">Form delivery is being configured. Please email {site.email}.</p>;
  }
  return <p className="mt-3 text-xs text-text-muted">Messages are sent through this contact form.</p>;
}

function Field({
  label,
  name,
  type = "text",
  value,
  onChange,
  autoComplete,
  required,
  className = "",
}: {
  label: string;
  name: string;
  type?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  autoComplete?: string;
  required?: boolean;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={name} className="mb-2 block text-xs uppercase tracking-[0.15em] text-text-muted">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        autoComplete={autoComplete}
        required={required}
        className="w-full rounded-xl border border-white/15 bg-bg-tertiary px-4 py-3 text-text-primary outline-none transition-colors focus:border-accent"
      />
    </div>
  );
}

function SocialIcon({
  href,
  label,
  icon: Icon,
}: {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" | "false" }>;
}) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      whileHover={{ y: -3, scale: 1.05 }}
      className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-text-primary transition-colors hover:border-accent hover:text-accent"
    >
      <Icon className="h-4 w-4" aria-hidden="true" />
    </motion.a>
  );
}
