"use client";

import { useEffect, useRef, useState } from "react";
import { AlertCircle, CheckCircle2, Loader2, MessageCircle } from "lucide-react";

import { services } from "@/data/services";
import { siteConfig } from "@/data/site";
import {
  contactSchema,
  fieldErrorsFrom,
  timelineOptions,
  type ContactInput,
  type FieldErrors,
} from "@/lib/validation";
import { cn } from "@/lib/utils";

type Status = "idle" | "submitting" | "success" | "error";

const initialValues = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  service: "",
  timeline: "",
  message: "",
  consent: false,
  companyWebsite: "",
};

interface ApiResponse {
  ok: boolean;
  reference?: string;
  message?: string;
  errors?: FieldErrors;
}

export function ContactForm({ defaultService }: { defaultService?: string }) {
  const [values, setValues] = useState({
    ...initialValues,
    service: defaultService ?? "",
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [reference, setReference] = useState<string | null>(null);
  const [formMessage, setFormMessage] = useState<string>("");
  const liveRegionRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (status === "success" || status === "error") {
      liveRegionRef.current?.focus();
    }
  }, [status]);

  const update = <K extends keyof typeof values>(key: K, value: (typeof values)[K]) => {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => {
      if (!current[key as keyof ContactInput]) return current;
      const next = { ...current };
      delete next[key as keyof ContactInput];
      return next;
    });
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormMessage("");

    const parsed = contactSchema.safeParse({
      ...values,
      service: values.service || undefined,
      timeline: values.timeline || undefined,
      consent: values.consent || undefined,
    });

    if (!parsed.success) {
      const mapped = fieldErrorsFrom(parsed.error);
      setErrors(mapped);
      setStatus("error");
      setFormMessage("Please check the highlighted fields and try again.");
      return;
    }

    setStatus("submitting");
    setErrors({});

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const payload = (await response.json()) as ApiResponse;

      if (!response.ok || !payload.ok) {
        setErrors(payload.errors ?? {});
        setStatus("error");
        setFormMessage(
          payload.message ??
            "We could not send your message. Please try again, or contact us directly by email or WhatsApp.",
        );
        return;
      }

      setStatus("success");
      setReference(payload.reference ?? null);
      setValues({ ...initialValues, service: defaultService ?? "" });
    } catch {
      setStatus("error");
      setFormMessage(
        "Your message could not be sent because the connection failed. Nothing was submitted — please try again, or use email or WhatsApp.",
      );
    }
  };

  if (status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-card border border-brand-green/30 bg-white p-8 shadow-soft"
      >
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand-green text-brand-black">
          <CheckCircle2 aria-hidden="true" className="h-6 w-6" />
        </span>
        <h3 className="mt-5 text-[1.35rem] font-semibold">Your inquiry has been received.</h3>
        <p className="mt-3 max-w-lg text-[0.95rem] leading-relaxed text-brand-gray">
          Thank you. Your message reached our team and we will reply by email, usually within one
          business day.
          {reference ? (
            <>
              {" "}
              Your reference is{" "}
              <span className="font-mono text-[0.82rem] text-brand-black">{reference}</span>.
            </>
          ) : null}
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={siteConfig.whatsapp.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-pill bg-brand-black px-5 py-3 text-[0.88rem] font-semibold text-brand-white"
          >
            <MessageCircle aria-hidden="true" className="h-4 w-4" />
            Continue on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              setStatus("idle");
              setReference(null);
            }}
            className="inline-flex items-center justify-center rounded-pill border border-brand-black/15 px-5 py-3 text-[0.88rem] font-semibold"
          >
            Send another inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      aria-busy={status === "submitting"}
      className="rounded-card border border-brand-black/8 bg-white p-6 shadow-soft sm:p-8"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-[1.25rem] font-semibold">Project inquiry</h2>
          <p className="mt-1 text-[0.85rem] text-brand-gray">
            Fields marked with an asterisk are required.
          </p>
        </div>
        <span className="hidden rounded-full bg-brand-green/15 px-3 py-1 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-brand-deep-green sm:inline">
          Replies within 1 business day
        </span>
      </div>

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <Field
          id="firstName"
          label="First name"
          required
          error={errors.firstName}
          value={values.firstName}
          onChange={(value) => update("firstName", value)}
          autoComplete="given-name"
        />
        <Field
          id="lastName"
          label="Last name"
          required
          error={errors.lastName}
          value={values.lastName}
          onChange={(value) => update("lastName", value)}
          autoComplete="family-name"
        />
        <Field
          id="email"
          label="Email address"
          type="email"
          required
          error={errors.email}
          value={values.email}
          onChange={(value) => update("email", value)}
          autoComplete="email"
          inputMode="email"
        />
        <Field
          id="phone"
          label="Phone number"
          type="tel"
          required
          error={errors.phone}
          value={values.phone}
          onChange={(value) => update("phone", value)}
          autoComplete="tel"
          inputMode="tel"
          placeholder="+880 19312-15130"
        />

        <div className="sm:col-span-1">
          <Label htmlFor="service">Service interested in</Label>
          <select
            id="service"
            name="service"
            value={values.service}
            onChange={(event) => update("service", event.target.value)}
            aria-describedby="service-hint"
            className="field mt-2 appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%228%22 viewBox=%220 0 12 8%22><path d=%22M1 1l5 5 5-5%22 stroke=%22%23030303%22 stroke-width=%221.5%22 fill=%22none%22 stroke-linecap=%22round%22/></svg>')] bg-[length:12px_8px] bg-[right_1rem_center] bg-no-repeat pr-10"
          >
            <option value="">I am not sure yet</option>
            {services.map((service) => (
              <option key={service.slug} value={service.slug}>
                {service.title}
              </option>
            ))}
          </select>
          <p id="service-hint" className="mt-1.5 text-[0.72rem] text-brand-gray">
            Optional — it helps us route your inquiry.
          </p>
        </div>

        <div className="sm:col-span-1">
          <Label htmlFor="timeline">Estimated timeline</Label>
          <select
            id="timeline"
            name="timeline"
            value={values.timeline}
            onChange={(event) => update("timeline", event.target.value)}
            className="field mt-2 appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%228%22 viewBox=%220 0 12 8%22><path d=%22M1 1l5 5 5-5%22 stroke=%22%23030303%22 stroke-width=%221.5%22 fill=%22none%22 stroke-linecap=%22round%22/></svg>')] bg-[length:12px_8px] bg-[right_1rem_center] bg-no-repeat pr-10"
          >
            <option value="">Prefer not to say</option>
            {timelineOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <Label htmlFor="message" required>
            Message
          </Label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            value={values.message}
            onChange={(event) => update("message", event.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={cn("message-hint", errors.message && "message-error")}
            placeholder="What are you building, what is it meant to achieve, and what is the timeline?"
            className={cn("field mt-2 resize-y", errors.message && "field-error")}
          />
          <div className="mt-1.5 flex items-center justify-between gap-4">
            <p id="message-hint" className="text-[0.72rem] text-brand-gray">
              A few sentences is enough to start.
            </p>
            <p className="shrink-0 font-mono text-[0.68rem] text-brand-gray/60">
              {values.message.length}/2000
            </p>
          </div>
          {errors.message ? <FieldError id="message-error">{errors.message}</FieldError> : null}
        </div>
      </div>

      {/* Honeypot — visually hidden and excluded from assistive technology */}
      <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="companyWebsite">Company website</label>
        <input
          id="companyWebsite"
          name="companyWebsite"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.companyWebsite}
          onChange={(event) => update("companyWebsite", event.target.value)}
        />
      </div>

      <div className="mt-6 flex items-start gap-3">
        <input
          id="consent"
          name="consent"
          type="checkbox"
          checked={values.consent}
          onChange={(event) => update("consent", event.target.checked)}
          aria-invalid={Boolean(errors.consent)}
          aria-describedby={errors.consent ? "consent-error" : undefined}
          className="mt-1 h-4 w-4 shrink-0 rounded border-brand-black/25 text-brand-black focus:ring-2 focus:ring-brand-green"
        />
        <div>
          <label htmlFor="consent" className="text-[0.82rem] leading-relaxed text-brand-gray">
            I agree that Clotab may store and use these details to respond to my inquiry, as described
            in the{" "}
            <a href="/privacy-policy" className="font-medium text-brand-black underline">
              Privacy Policy
            </a>
            . *
          </label>
          {errors.consent ? <FieldError id="consent-error">{errors.consent}</FieldError> : null}
        </div>
      </div>

      <div
        ref={liveRegionRef}
        tabIndex={-1}
        role="status"
        aria-live="polite"
        className={cn(
          "mt-5 flex items-start gap-2 rounded-2xl border px-4 py-3 text-[0.85rem] outline-none",
          status === "error"
            ? "border-red-500/30 bg-red-50 text-red-700"
            : "hidden border-transparent",
        )}
      >
        {status === "error" ? (
          <>
            <AlertCircle aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
            <span>
              {formMessage ||
                "Please check the highlighted fields and try again."}
            </span>
          </>
        ) : null}
      </div>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="group inline-flex h-12 items-center justify-center gap-2 rounded-pill bg-brand-green px-7 text-[0.95rem] font-semibold text-brand-black shadow-[0_14px_34px_-16px_rgba(6,254,36,0.95)] transition-transform duration-300 hover:-translate-y-0.5 disabled:pointer-events-none disabled:opacity-60"
        >
          {status === "submitting" ? (
            <>
              <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
              Sending…
            </>
          ) : (
            "Send inquiry"
          )}
        </button>
        <p className="text-[0.72rem] leading-relaxed text-brand-gray">
          Your details are never sold or shared for marketing.
        </p>
      </div>
    </form>
  );
}

function Label({
  htmlFor,
  children,
  required,
}: {
  htmlFor: string;
  children: React.ReactNode;
  required?: boolean;
}) {
  return (
    <label htmlFor={htmlFor} className="text-[0.82rem] font-semibold text-brand-black">
      {children}
      {required ? <span className="ml-0.5 text-brand-deep-green">*</span> : null}
    </label>
  );
}

function FieldError({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <p id={id} className="mt-1.5 flex items-center gap-1.5 text-[0.75rem] text-red-600">
      <AlertCircle aria-hidden="true" className="h-3.5 w-3.5" />
      {children}
    </p>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  required,
  type = "text",
  autoComplete,
  inputMode,
  placeholder,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  required?: boolean;
  type?: string;
  autoComplete?: string;
  inputMode?: "text" | "email" | "tel";
  placeholder?: string;
}) {
  return (
    <div>
      <Label htmlFor={id} required={required}>
        {label}
      </Label>
      <input
        id={id}
        name={id}
        type={type}
        required={required}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        autoComplete={autoComplete}
        inputMode={inputMode}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn("field mt-2", error && "field-error")}
      />
      {error ? <FieldError id={`${id}-error`}>{error}</FieldError> : null}
    </div>
  );
}
