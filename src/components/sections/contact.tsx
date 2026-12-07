"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { contactIntents, site } from "@/content/site";

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent" }
  | { kind: "error"; message: string };

const field =
  "w-full rounded-lg border border-edge bg-panel px-3.5 py-3 text-base text-ink placeholder:text-muted focus:border-accent focus:outline-none";

export function Contact() {
  const [intent, setIntent] = useState<string>("hiring");
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus({ kind: "sending" });
    setErrors({});
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, intent }),
      });
      const body = (await res.json().catch(() => ({}))) as {
        error?: string;
        fields?: Record<string, string>;
      };
      if (res.ok) {
        setStatus({ kind: "sent" });
        form.reset();
        return;
      }
      if (body.fields) setErrors(body.fields);
      setStatus({
        kind: "error",
        message:
          body.error ??
          "Something went wrong. Please try again or reach me on LinkedIn.",
      });
    } catch {
      setStatus({
        kind: "error",
        message: "Network error. Please try again or reach me on LinkedIn.",
      });
    }
  }

  const detailLabel =
    intent === "hiring"
      ? "Role and team"
      : intent === "consulting"
        ? "Project and timeline"
        : "Message";

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="py-16 md:py-24"
    >
      <div className="grid gap-10 rounded-2xl border border-line bg-panel p-6 md:p-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <div className="flex flex-col gap-4">
          <h2
            id="contact-title"
            className="font-display text-3xl font-bold tracking-tight md:text-4xl"
          >
            Let&apos;s build something resilient.
          </h2>
          <p className="text-soft">
            Open to senior roles in the Netherlands, Europe and the Middle East,
            and to selected consulting engagements.
          </p>
          <ul className="mt-2 flex flex-col gap-2 font-semibold">
            {site.links.booking ? (
              <li>
                <a
                  className="text-accent-ink hover:underline"
                  href={site.links.booking}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Book a 30-minute discovery call
                </a>
              </li>
            ) : null}
            <li>
              <a
                className="text-accent-ink hover:underline"
                href={site.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                Connect on LinkedIn
              </a>
            </li>
            <li>
              <a
                className="text-accent-ink hover:underline"
                href={site.links.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                Follow on GitHub
              </a>
            </li>
          </ul>
        </div>

        {status.kind === "sent" ? (
          <div role="status" className="flex flex-col justify-center gap-2">
            <p className="font-display text-2xl font-semibold">
              Thank you, your message is on its way.
            </p>
            <p className="text-soft">
              I usually reply within two working days.
            </p>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
            <fieldset className="flex flex-col gap-3">
              <legend className="mb-2 font-semibold">
                What brings you here?
              </legend>
              <div className="flex flex-wrap gap-2">
                {contactIntents.map((i) => (
                  <label
                    key={i.value}
                    className={`inline-flex min-h-11 cursor-pointer items-center rounded-full border px-4 text-[15px] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent ${
                      intent === i.value
                        ? "border-accent bg-accent text-[#111]"
                        : "border-edge"
                    }`}
                  >
                    <input
                      type="radio"
                      name="intent-choice"
                      value={i.value}
                      checked={intent === i.value}
                      onChange={() => setIntent(i.value)}
                      className="sr-only"
                    />
                    {i.label}
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="name" label="Name" error={errors.name}>
                <input
                  id="name"
                  name="name"
                  autoComplete="name"
                  required
                  className={field}
                  aria-invalid={!!errors.name}
                />
              </Field>
              <Field id="email" label="Work email" error={errors.email}>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  className={field}
                  aria-invalid={!!errors.email}
                />
              </Field>
            </div>
            <Field
              id="company"
              label="Company (optional)"
              error={errors.company}
            >
              <input
                id="company"
                name="company"
                autoComplete="organization"
                className={field}
              />
            </Field>
            <Field id="message" label={detailLabel} error={errors.message}>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                className={field}
                aria-invalid={!!errors.message}
              />
            </Field>
            <div aria-hidden className="hidden">
              <label htmlFor="website">Website</label>
              <input
                id="website"
                name="website"
                tabIndex={-1}
                autoComplete="off"
              />
            </div>
            {status.kind === "error" ? (
              <p
                role="alert"
                className="text-[15px] font-medium text-[var(--dz-ink)]"
              >
                {status.message}
              </p>
            ) : null}
            <div>
              <Button type="submit" disabled={status.kind === "sending"}>
                {status.kind === "sending" ? "Sending…" : "Send message"}
              </Button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-[15px] font-medium">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="text-sm text-[var(--dz-ink)]">
          {error}
        </p>
      ) : null}
    </div>
  );
}
