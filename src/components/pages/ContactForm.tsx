"use client";

import { FormEvent, useMemo, useState } from "react";
import { serviceSelectOptions } from "@/data/services";
import { enquiryMailto, siteConfig } from "@/config/site";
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

export function ContactForm() {
  const { locale, messages } = usePreferences();
  const [values, setValues] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState<FormState | null>(null);
  const [copied, setCopied] = useState(false);
  const [endpointNote, setEndpointNote] = useState("");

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
    if (next.companyName.trim().length < 2) nextErrors.companyName = messages.form.errors.companyName;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(next.email.trim())) {
      nextErrors.email = messages.form.errors.email;
    }
    if (next.phone.trim().length < 7) nextErrors.phone = messages.form.errors.phone;
    if (!next.service) nextErrors.service = messages.form.errors.service;
    if (next.description.trim().length < 20) {
      nextErrors.description = messages.form.errors.description;
    }
    return nextErrors;
  };

  const summaryText = (next: FormState) => {
    const serviceLabel =
      options.find((option) => option.value === next.service)?.label ??
      serviceSelectOptions.find((option) => option.value === next.service)?.label ??
      next.service;
    return [
      "EESA project enquiry",
      `Full Name: ${next.fullName}`,
      `Company Name: ${next.companyName}`,
      `Email Address: ${next.email}`,
      `Phone Number: ${next.phone}`,
      `Service Required: ${serviceLabel}`,
      `Project Description: ${next.description}`,
    ].join("\n");
  };

  const whatsappHref = useMemo(() => {
    if (!submitted) return siteConfig.whatsappUrl;
    return `${siteConfig.whatsappUrl}?text=${encodeURIComponent(summaryText(submitted))}`;
    // summaryText depends on localized option labels
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [submitted, options]);

  const mailtoHref = useMemo(() => {
    if (!submitted) return `mailto:${siteConfig.email}`;
    return enquiryMailto("EESA project enquiry", summaryText(submitted));
    // summaryText depends on localized option labels
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [submitted, options]);

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    if (siteConfig.contactEndpoint) {
      try {
        await fetch(siteConfig.contactEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(values),
        });
        setEndpointNote("Enquiry also sent to the configured contact endpoint.");
      } catch {
        setEndpointNote(
          "The optional contact endpoint could not be reached. You can still email or WhatsApp the enquiry.",
        );
      }
    }

    setSubmitted(values);
  };

  if (submitted) {
    return (
      <div className="tr-card rounded-[22px] bg-white p-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
          {messages.form.summary}
        </p>
        <h2 className="mt-2 text-2xl font-semibold text-ink">{messages.form.ready}</h2>
        <pre className="mt-4 whitespace-pre-wrap rounded-[12px] bg-mist p-4 font-sans text-sm leading-7 text-ink-secondary" dir="ltr">
          {summaryText(submitted)}
        </pre>
        {endpointNote ? <p className="mt-3 text-sm text-ink-secondary">{endpointNote}</p> : null}
        <div className="mt-5 flex flex-wrap gap-3">
          <Button href={mailtoHref} external>
            {messages.form.emailAction} {siteConfig.email}
          </Button>
          <Button href={whatsappHref} external variant="whatsapp">
            {messages.form.whatsappAction}
          </Button>
          <Button
            variant="secondary"
            onClick={async () => {
              await navigator.clipboard.writeText(summaryText(submitted));
              setCopied(true);
            }}
          >
            {copied ? messages.form.copied : messages.form.copy}
          </Button>
          <Button
            variant="ghost"
            onClick={() => {
              setSubmitted(null);
              setCopied(false);
              setEndpointNote("");
            }}
          >
            {messages.form.edit}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="tr-card rounded-[22px] bg-white p-6" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label={messages.form.fullName}
          value={values.fullName}
          error={errors.fullName}
          onChange={(fullName) => setValues((current) => ({ ...current, fullName }))}
        />
        <Field
          label={messages.form.companyName}
          value={values.companyName}
          error={errors.companyName}
          onChange={(companyName) => setValues((current) => ({ ...current, companyName }))}
        />
        <Field
          label={messages.form.email}
          type="email"
          value={values.email}
          error={errors.email}
          onChange={(email) => setValues((current) => ({ ...current, email }))}
        />
        <Field
          label={messages.form.phone}
          value={values.phone}
          error={errors.phone}
          onChange={(phone) => setValues((current) => ({ ...current, phone }))}
        />
      </div>
      <label className="mt-4 block text-sm font-medium text-ink">
        {messages.form.service}
        <select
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
        {errors.service ? <span className="mt-1 block text-xs text-red-700">{errors.service}</span> : null}
      </label>
      <label className="mt-4 block text-sm font-medium text-ink">
        {messages.form.description}
        <textarea
          className="mt-1.5 min-h-32 w-full rounded-[12px] border border-line bg-mist px-3 py-2.5 text-sm outline-none focus:border-obsidian"
          placeholder={messages.form.placeholder}
          value={values.description}
          onChange={(event) =>
            setValues((current) => ({ ...current, description: event.target.value }))
          }
        />
        {errors.description ? (
          <span className="mt-1 block text-xs text-red-700">{errors.description}</span>
        ) : null}
      </label>
      <div className="mt-5">
        <Button type="submit">{messages.form.submit}</Button>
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
  value,
  onChange,
  error,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
}) {
  return (
    <label className="block text-sm font-medium text-ink">
      {label}
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-1.5 w-full rounded-[12px] border border-line bg-mist px-3 py-2.5 text-sm outline-none focus:border-obsidian"
        dir={type === "email" ? "ltr" : undefined}
      />
      {error ? <span className="mt-1 block text-xs text-red-700">{error}</span> : null}
    </label>
  );
}
