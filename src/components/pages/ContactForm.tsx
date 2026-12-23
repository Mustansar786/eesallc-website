"use client";

import { FormEvent, useMemo, useState } from "react";
import { serviceSelectOptions } from "@/data/services";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/Button";
import { usePreferences } from "@/components/layout/PreferencesProvider";
import { localizeService } from "@/i18n/content";
import { services } from "@/data/services";

type FormState = {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  service: string;
  description: string;
};

const initial: FormState = {
  fullName: "",
  companyName: "",
  email: "",
  phone: "",
  service: "",
  description: "",
};

function englishTopic(service: string) {
  const match = serviceSelectOptions.find((option) => option.value === service);
  return match?.label.trim() || service.trim() || "General Enquiry";
}

export function ContactForm() {
  const { locale, messages } = usePreferences();
  const [values, setValues] = useState<FormState>(initial);
  const [website, setWebsite] = useState("");
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [succeeded, setSucceeded] = useState(false);
  const [failed, setFailed] = useState(false);

  const options = useMemo(
    () => [
      ...services.map((service) => ({
        value: service.slug,
        label: localizeService(service, locale).title,
      })),
      { value: "erp-crm-integration", label: messages.form.integration },
      { value: "other", label: messages.form.other },
    ],
    [locale, messages.form.integration, messages.form.other],
  );

  const validate = (next: FormState) => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (next.fullName.trim().length < 2) nextErrors.fullName = messages.form.errors.fullName;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(next.email.trim())) {
      nextErrors.email = messages.form.errors.email;
    }
    if (!next.service) nextErrors.service = messages.form.errors.service;
    if (next.description.trim().length < 20) {
      nextErrors.description = messages.form.errors.description;
    }
    return nextErrors;
  };

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (submitting) return;

    const nextErrors = validate(values);
    setErrors(nextErrors);
    setFailed(false);
    if (Object.keys(nextErrors).length > 0) return;

    const payload = {
      kind: "contact",
      name: values.fullName.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
      company: values.companyName.trim(),
      topic: englishTopic(values.service),
      product: "EESA LLC Website",
      track: "",
      volume: "",
      message: values.description.trim(),
      notes: `Source: eesallc.com | Locale: ${locale}`,
      page:
        typeof window !== "undefined"
          ? window.location.pathname
          : locale === "ar"
            ? "/ar/contact/"
            : "/contact/",
      website,
    };

    setSubmitting(true);
    try {
      const response = await fetch(siteConfig.leadsEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data: unknown = await response.json().catch(() => null);
      const ok =
        response.ok &&
        typeof data === "object" &&
        data !== null &&
        "ok" in data &&
        (data as { ok: unknown }).ok === true;
      if (!ok) {
        setFailed(true);
        return;
      }
      setValues(initial);
      setWebsite("");
      setErrors({});
      setSucceeded(true);
    } catch {
      setFailed(true);
    } finally {
      setSubmitting(false);
    }
  };

  if (succeeded) {
    return (
      <div className="tr-card rounded-[22px] bg-white p-6" role="status">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
          {messages.pages.contactEyebrow}
        </p>
        <h2 className="mt-2 text-2xl font-semibold text-ink">{messages.form.successTitle}</h2>
        <p className="mt-3 text-[15px] leading-7 text-ink-secondary">{messages.form.successBody}</p>
        <div className="mt-5">
          <Button
            variant="secondary"
            onClick={() => {
              setSucceeded(false);
              setFailed(false);
            }}
          >
            {messages.form.sendAnother}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="tr-card relative rounded-[22px] bg-white p-6" noValidate>
      <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
        <label>
          Website
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            value={website}
            onChange={(event) => setWebsite(event.target.value)}
          />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label={messages.form.fullName}
          name="name"
          value={values.fullName}
          error={errors.fullName}
          onChange={(fullName) => setValues((current) => ({ ...current, fullName }))}
        />
        <Field
          label={messages.form.companyName}
          name="company"
          value={values.companyName}
          error={errors.companyName}
          onChange={(companyName) => setValues((current) => ({ ...current, companyName }))}
        />
        <Field
          label={messages.form.email}
          name="email"
          type="email"
          value={values.email}
          error={errors.email}
          onChange={(email) => setValues((current) => ({ ...current, email }))}
        />
        <Field
          label={messages.form.phone}
          name="phone"
          value={values.phone}
          error={errors.phone}
          onChange={(phone) => setValues((current) => ({ ...current, phone }))}
        />
      </div>
      <label className="mt-4 block text-sm font-medium text-ink">
        {messages.form.service}
        <select
          name="service"
          className="mt-1.5 w-full rounded-[12px] border border-line bg-mist px-3 py-2.5 text-sm outline-none focus:border-obsidian"
          value={values.service}
          onChange={(event) => setValues((current) => ({ ...current, service: event.target.value }))}
        >
          <option value="">{messages.form.selectService}</option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {errors.service ? <span className="mt-1 block text-xs text-signal">{errors.service}</span> : null}
      </label>
      <label className="mt-4 block text-sm font-medium text-ink">
        {messages.form.description}
        <textarea
          name="message"
          className="mt-1.5 min-h-32 w-full rounded-[12px] border border-line bg-mist px-3 py-2.5 text-sm outline-none focus:border-obsidian"
          placeholder={messages.form.placeholder}
          value={values.description}
          onChange={(event) =>
            setValues((current) => ({ ...current, description: event.target.value }))
          }
        />
        {errors.description ? (
          <span className="mt-1 block text-xs text-signal">{errors.description}</span>
        ) : null}
      </label>
      {failed ? (
        <div className="mt-4 rounded-[12px] border border-line bg-mist px-4 py-3" role="alert">
          <p className="text-sm font-semibold text-ink">{messages.form.errorTitle}</p>
          <p className="mt-1 text-sm leading-6 text-ink-secondary">{messages.form.errorBody}</p>
          <div className="mt-3 flex flex-wrap gap-3 text-sm font-medium">
            <a href={`mailto:${siteConfig.email}`} className="text-ink underline" dir="ltr">
              {siteConfig.email}
            </a>
            <a
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink underline"
            >
              WhatsApp
            </a>
          </div>
        </div>
      ) : null}
      <div className="mt-5">
        <Button type="submit" disabled={submitting}>
          {submitting ? messages.form.sending : messages.form.submit}
        </Button>
      </div>
      <p className="mt-3 text-xs text-ink-muted">
        {messages.form.after}{" "}
        <span dir="ltr">{siteConfig.email}</span>
      </p>
    </form>
  );
}

function Field({
  label,
  name,
  value,
  onChange,
  error,
  type = "text",
}: {
  label: string;
  name: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
}) {
  return (
    <label className="block text-sm font-medium text-ink">
      {label}
      <input
        name={name}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-1.5 w-full rounded-[12px] border border-line bg-mist px-3 py-2.5 text-sm outline-none focus:border-obsidian"
        dir={type === "email" ? "ltr" : undefined}
      />
      {error ? <span className="mt-1 block text-xs text-signal">{error}</span> : null}
    </label>
  );
}
