"use client";

import { FormEvent, useMemo, useState } from "react";
import { serviceSelectOptions } from "@/data/services";
import { enquiryMailto, siteConfig } from "@/config/site";
import { Button } from "@/components/ui/Button";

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

function validate(values: FormState) {
  const errors: Partial<Record<keyof FormState, string>> = {};
  if (values.fullName.trim().length < 2) errors.fullName = "Enter your full name.";
  if (values.companyName.trim().length < 2) errors.companyName = "Enter your company name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Enter a valid email address.";
  }
  if (values.phone.trim().length < 7) errors.phone = "Enter a phone number.";
  if (!values.service) errors.service = "Select a service.";
  if (values.description.trim().length < 20) {
    errors.description = "Describe the project in at least 20 characters.";
  }
  return errors;
}

function summaryText(values: FormState) {
  const serviceLabel =
    serviceSelectOptions.find((option) => option.value === values.service)?.label ?? values.service;
  return [
    "EESA project enquiry",
    `Full Name: ${values.fullName}`,
    `Company Name: ${values.companyName}`,
    `Email Address: ${values.email}`,
    `Phone Number: ${values.phone}`,
    `Service Required: ${serviceLabel}`,
    `Project Description: ${values.description}`,
  ].join("\n");
}

export function ContactForm() {
  const [values, setValues] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState<FormState | null>(null);
  const [copied, setCopied] = useState(false);
  const [endpointNote, setEndpointNote] = useState("");

  const whatsappHref = useMemo(() => {
    if (!submitted) return siteConfig.whatsappUrl;
    return `${siteConfig.whatsappUrl}?text=${encodeURIComponent(summaryText(submitted))}`;
  }, [submitted]);

  const mailtoHref = useMemo(() => {
    if (!submitted) return `mailto:${siteConfig.email}`;
    return enquiryMailto("EESA project enquiry", summaryText(submitted));
  }, [submitted]);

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
          Enquiry summary
        </p>
        <h2 className="mt-2 text-2xl font-semibold text-ink">Ready to send</h2>
        <pre className="mt-4 whitespace-pre-wrap rounded-[12px] bg-mist p-4 font-sans text-sm leading-7 text-ink-secondary">
          {summaryText(submitted)}
        </pre>
        {endpointNote ? <p className="mt-3 text-sm text-ink-secondary">{endpointNote}</p> : null}
        <div className="mt-5 flex flex-wrap gap-3">
          <Button href={mailtoHref} external>
            Email {siteConfig.email}
          </Button>
          <Button href={whatsappHref} external variant="whatsapp">
            Send Enquiry on WhatsApp
          </Button>
          <Button
            variant="secondary"
            onClick={async () => {
              await navigator.clipboard.writeText(summaryText(submitted));
              setCopied(true);
            }}
          >
            {copied ? "Copied" : "Copy Enquiry Summary"}
          </Button>
          <Button
            variant="ghost"
            onClick={() => {
              setSubmitted(null);
              setCopied(false);
              setEndpointNote("");
            }}
          >
            Edit enquiry
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="tr-card rounded-[22px] bg-white p-6" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label="Full Name"
          value={values.fullName}
          error={errors.fullName}
          onChange={(fullName) => setValues((current) => ({ ...current, fullName }))}
        />
        <Field
          label="Company Name"
          value={values.companyName}
          error={errors.companyName}
          onChange={(companyName) => setValues((current) => ({ ...current, companyName }))}
        />
        <Field
          label="Email Address"
          type="email"
          value={values.email}
          error={errors.email}
          onChange={(email) => setValues((current) => ({ ...current, email }))}
        />
        <Field
          label="Phone Number"
          value={values.phone}
          error={errors.phone}
          onChange={(phone) => setValues((current) => ({ ...current, phone }))}
        />
      </div>
      <label className="mt-4 block text-sm font-medium text-ink">
        Service Required
        <select
          className="mt-1.5 w-full rounded-[12px] border border-line bg-mist px-3 py-2.5 text-sm outline-none focus:border-obsidian"
          value={values.service}
          onChange={(event) => setValues((current) => ({ ...current, service: event.target.value }))}
        >
          <option value="">Select a service</option>
          {serviceSelectOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {errors.service ? <span className="mt-1 block text-xs text-red-700">{errors.service}</span> : null}
      </label>
      <label className="mt-4 block text-sm font-medium text-ink">
        Project Description
        <textarea
          className="mt-1.5 min-h-32 w-full rounded-[12px] border border-line bg-mist px-3 py-2.5 text-sm outline-none focus:border-obsidian"
          placeholder="Describe the outcome, current ERP or CRM platforms such as Dynamics 365, Sage, ERPNext, or Xero, and any third-party systems to connect."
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
        <Button type="submit">Prepare enquiry</Button>
      </div>
      <p className="mt-3 text-xs text-ink-muted">
        After you prepare the enquiry, you can email {siteConfig.email} or send it on WhatsApp.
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
      />
      {error ? <span className="mt-1 block text-xs text-red-700">{error}</span> : null}
    </label>
  );
}
