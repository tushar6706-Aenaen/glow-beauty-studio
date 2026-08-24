"use client";

import { useId, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, MessageCircle, Phone } from "lucide-react";
import { Button, AnchorButton } from "@/components/ui/button";
import { services } from "@/data/services";
import { submitBooking } from "@/lib/booking";
import { buildTelUrl } from "@/lib/whatsapp";
import { business } from "@/config/business";
import { useWhatsAppFallback } from "@/hooks/useWhatsAppFallback";
import type { BookingRequest } from "@/types";

type Errors = Partial<Record<keyof BookingRequest, string>>;

function todayIso(): string {
  return new Date().toISOString().split("T")[0];
}

export function BookingForm() {
  const searchParams = useSearchParams();
  const preselectedService = searchParams.get("service") ?? "";

  const formId = useId();
  const [values, setValues] = useState({
    serviceSlug: services.some((s) => s.slug === preselectedService) ? preselectedService : "",
    date: "",
    time: "",
    name: "",
    phone: "",
    notes: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "error">("idle");
  const [redirectUrl, setRedirectUrl] = useState<string | null>(null);
  const { showFallback, notifyClicked } = useWhatsAppFallback();

  function validate(): Errors {
    const next: Errors = {};
    if (!values.serviceSlug) next.serviceSlug = "Please choose a service.";
    if (!values.date) next.date = "Please choose a preferred date.";
    if (!values.time) next.time = "Please choose a preferred time.";
    if (!values.name.trim()) next.name = "Please enter your name.";
    if (!values.phone.trim() || values.phone.replace(/\D/g, "").length < 8) {
      next.phone = "Please enter a valid phone number.";
    }
    return next;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setStatus("submitting");
    const service = services.find((s) => s.slug === values.serviceSlug);
    const result = await submitBooking({
      serviceSlug: values.serviceSlug,
      serviceName: service?.name ?? values.serviceSlug,
      date: values.date,
      time: values.time,
      name: values.name.trim(),
      phone: values.phone.trim(),
      notes: values.notes.trim() || undefined,
    });

    if (result.ok && result.redirectUrl) {
      setRedirectUrl(result.redirectUrl);
      setStatus("done");
      notifyClicked();
      window.open(result.redirectUrl, "_blank", "noopener,noreferrer");
    } else {
      setStatus("error");
    }
  }

  if (status === "done" && redirectUrl) {
    return (
      <div className="border border-sand bg-porcelain p-8 text-center sm:p-12">
        <CheckCircle2 className="mx-auto size-10 text-gilt" aria-hidden />
        <h2 className="mt-4 font-display text-2xl text-espresso">Your request is ready</h2>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-taupe">
          We&apos;ve opened WhatsApp with your appointment details filled in — just hit send and we&apos;ll
          confirm your slot shortly. If it didn&apos;t open automatically, use the button below.
        </p>
        <div className="mt-6 flex justify-center">
          <AnchorButton
            href={redirectUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="whatsapp"
            onClick={notifyClicked}
          >
            <MessageCircle className="size-4" aria-hidden />
            Continue to WhatsApp
          </AnchorButton>
        </div>

        {showFallback && (
          <div role="status" aria-live="polite" className="mx-auto mt-6 max-w-sm border border-sand bg-ivory p-4">
            <p className="text-xs leading-relaxed text-espresso-soft">
              Still nothing? You may not have WhatsApp on this device — call us instead and we&apos;ll take your
              details directly.
            </p>
            <a
              href={buildTelUrl()}
              className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-espresso underline underline-offset-4 hover:text-gilt"
            >
              <Phone className="size-3.5" aria-hidden />
              Call us at {business.phoneDisplay}
            </a>
          </div>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <Field label="Service" htmlFor={`${formId}-service`} error={errors.serviceSlug}>
        <select
          id={`${formId}-service`}
          className="w-full border border-sand bg-ivory px-4 py-3 text-sm text-espresso focus-visible:outline-2 focus-visible:outline-gilt"
          value={values.serviceSlug}
          aria-invalid={Boolean(errors.serviceSlug)}
          aria-describedby={errors.serviceSlug ? `${formId}-service-error` : undefined}
          onChange={(e) => setValues((v) => ({ ...v, serviceSlug: e.target.value }))}
        >
          <option value="">Select a service</option>
          {services.map((service) => (
            <option key={service.slug} value={service.slug}>
              {service.name}
            </option>
          ))}
        </select>
      </Field>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Preferred date" htmlFor={`${formId}-date`} error={errors.date}>
          <input
            id={`${formId}-date`}
            type="date"
            min={todayIso()}
            className="w-full border border-sand bg-ivory px-4 py-3 text-sm text-espresso focus-visible:outline-2 focus-visible:outline-gilt"
            value={values.date}
            aria-invalid={Boolean(errors.date)}
            aria-describedby={errors.date ? `${formId}-date-error` : undefined}
            onChange={(e) => setValues((v) => ({ ...v, date: e.target.value }))}
          />
        </Field>

        <Field label="Preferred time" htmlFor={`${formId}-time`} error={errors.time}>
          <input
            id={`${formId}-time`}
            type="time"
            className="w-full border border-sand bg-ivory px-4 py-3 text-sm text-espresso focus-visible:outline-2 focus-visible:outline-gilt"
            value={values.time}
            aria-invalid={Boolean(errors.time)}
            aria-describedby={errors.time ? `${formId}-time-error` : undefined}
            onChange={(e) => setValues((v) => ({ ...v, time: e.target.value }))}
          />
        </Field>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Your name" htmlFor={`${formId}-name`} error={errors.name}>
          <input
            id={`${formId}-name`}
            type="text"
            autoComplete="name"
            className="w-full border border-sand bg-ivory px-4 py-3 text-sm text-espresso focus-visible:outline-2 focus-visible:outline-gilt"
            value={values.name}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${formId}-name-error` : undefined}
            onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
          />
        </Field>

        <Field label="Phone number" htmlFor={`${formId}-phone`} error={errors.phone}>
          <input
            id={`${formId}-phone`}
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="98765 43210"
            className="w-full border border-sand bg-ivory px-4 py-3 text-sm text-espresso focus-visible:outline-2 focus-visible:outline-gilt"
            value={values.phone}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? `${formId}-phone-error` : undefined}
            onChange={(e) => setValues((v) => ({ ...v, phone: e.target.value }))}
          />
        </Field>
      </div>

      <Field label="Anything we should know? (optional)" htmlFor={`${formId}-notes`}>
        <textarea
          id={`${formId}-notes`}
          rows={3}
          className="w-full border border-sand bg-ivory px-4 py-3 text-sm text-espresso focus-visible:outline-2 focus-visible:outline-gilt"
          value={values.notes}
          onChange={(e) => setValues((v) => ({ ...v, notes: e.target.value }))}
        />
      </Field>

      {status === "error" && (
        <p role="alert" className="text-sm text-red-700">
          Something went wrong preparing your request. Please try again, or message us directly on
          WhatsApp.
        </p>
      )}

      <Button type="submit" size="lg" className="w-full justify-center" disabled={status === "submitting"}>
        {status === "submitting" ? "Preparing your request…" : "Send Booking Request via WhatsApp"}
      </Button>
      <p className="text-center text-xs text-taupe">
        This sends your details to us on WhatsApp — we&apos;ll confirm your slot there.
      </p>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-2 block text-xs tracking-wide text-espresso-soft uppercase">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${htmlFor}-error`} role="alert" className="mt-1.5 text-xs text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}
