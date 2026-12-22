"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { trackEnquiry } from "../analytics";
import styles from "./consulting.module.css";

// An explicit empty value opts into email drafts; an unset ID uses the default form.
const formId = (process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID ?? "mvkrwgbj").trim();
const endpoint =
  formId && /^[a-zA-Z0-9_-]+$/.test(formId)
    ? `https://formspree.io/f/${formId}`
    : null;

type Field = "name" | "email" | "message";
type Errors = Partial<Record<Field, string>>;
type Status = "idle" | "sending" | "sent" | "error" | "draft";
const prompts = {
  name: "Enter your name.",
  email: "Enter a valid email address.",
  message: "Describe your project.",
};

export default function Enquiry({ workEmail }: { workEmail: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const busy = status === "sending";
  const sending = useRef(false);
  const feedback = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (status === "sent" || status === "error" || status === "draft") {
      feedback.current?.scrollIntoView({ block: "nearest" });
    }
  }, [status]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name")).trim();
    const email = String(data.get("email")).trim();
    const message = String(data.get("message")).trim();
    // Textareas support required, but not the pattern attribute.
    if (!message) {
      setErrors({ message: prompts.message });
      setStatus("idle");
      form.querySelector("textarea")?.focus();
      return;
    }
    if (data.get("_gotcha")) {
      setStatus("error");
      return;
    }
    if (!endpoint) {
      const service = String(data.get("service")).trim();
      const company = String(data.get("company")).trim();
      const details = [
        name,
        email,
        service && `Service: ${service}`,
        company && `Company: ${company}`,
      ]
        .filter(Boolean)
        .join("\r\n");
      const body = encodeURIComponent(`${message}\r\n\r\n${details}`);
      setStatus("draft");
      window.location.href = `mailto:${workEmail}?subject=Project%20enquiry&body=${body}`;
      return;
    }
    sending.current = true;
    setStatus("sending");
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch(form.action, {
        method: form.method,
        body: data,
        headers: { Accept: "application/json" },
        signal: controller.signal,
      });
      if (!response.ok) throw new Error("Enquiry rejected");
      form.reset();
      setStatus("sent");
      trackEnquiry();
    } catch {
      setStatus("error");
    } finally {
      sending.current = false;
      clearTimeout(timeout);
    }
  }

  function validation(field: Field) {
    return {
      id: field,
      name: field,
      required: true,
      readOnly: busy,
      "aria-invalid": errors[field] ? true : undefined,
      "aria-describedby": errors[field] ? `${field}-error` : undefined,
      onInvalid: () => {
        setErrors((previous) => ({ ...previous, [field]: prompts[field] }));
      },
      onChange: () => {
        if (errors[field]) setErrors({ ...errors, [field]: undefined });
      },
    };
  }

  return (
    <form
      className={styles.form}
      onSubmit={submit}
      onChange={() => {
        if (!busy) setStatus("idle");
      }}
      action={endpoint ?? undefined}
      method="POST"
      encType="multipart/form-data"
      aria-label="Project enquiry"
    >
      {!endpoint && (
        <noscript>Please use the email link to contact us directly.</noscript>
      )}
      <p>
        <span>*</span> Required
      </p>
      <div>
        <label htmlFor="name">
          Name <span aria-hidden="true">*</span>
        </label>
        <input
          {...validation("name")}
          pattern=".*\S.*"
          autoComplete="name"
          maxLength={120}
        />
        {errors.name && (
          <p id="name-error" className={styles.error}>
            {errors.name}
          </p>
        )}
      </div>
      <div>
        <label htmlFor="email">
          Work email <span aria-hidden="true">*</span>
        </label>
        <input
          {...validation("email")}
          type="email"
          autoComplete="email"
          maxLength={254}
        />
        {errors.email && (
          <p id="email-error" className={styles.error}>
            {errors.email}
          </p>
        )}
      </div>
      <div className={styles.optional}>
        <div>
          <label htmlFor="service">What do you need help with?</label>
          <select id="service" name="service" disabled={busy}>
            <option value="">Other / unsure</option>
            <option>AI &amp; automation</option>
            <option>Software engineering</option>
            <option>Data science &amp; ML</option>
          </select>
        </div>
        <div>
          <label htmlFor="company">Company (optional)</label>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            maxLength={160}
            readOnly={busy}
          />
        </div>
      </div>
      <div>
        <label htmlFor="message">
          Tell us about your project <span aria-hidden="true">*</span>
        </label>
        <textarea
          {...validation("message")}
          rows={4}
          maxLength={endpoint ? 5000 : 1200}
        />
        {errors.message && (
          <p id="message-error" className={styles.error}>
            {errors.message}
          </p>
        )}
      </div>
      <input
        hidden
        aria-hidden="true"
        name="_gotcha"
        tabIndex={-1}
        autoComplete="off"
      />
      <Link
        className="text-link text-sm justify-self-start"
        href="/privacy#enquiries"
      >
        How we use your details
      </Link>
      <button type="submit" disabled={busy}>
        {busy ? "Sending…" : endpoint ? "Send enquiry" : "Open email draft"}
      </button>
      <div
        role={status === "error" ? "alert" : "status"}
        ref={feedback}
        className="empty:hidden"
      >
        {busy && "Sending your enquiry…"}
        {status === "sent" &&
          "Thank you for getting in touch. We’ve received your enquiry."}
        {status === "draft" &&
          `Nothing has been sent yet. If no draft opened, copy your message and email ${workEmail}.`}
        {status === "error" && (
          <span className={styles.error}>
            We couldn’t confirm delivery. Your details are still here. Please
            try again or email {workEmail}.
          </span>
        )}
      </div>
    </form>
  );
}
