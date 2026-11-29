"use client";

import { useEffect, useRef, useState } from "react";
import { brand } from "@/config/brand";
import Icon from "@/components/ui/Icon";
import {
  fieldsByVariant,
  validateEnquiry,
  type EnquiryVariant,
  type Errors,
  type FieldDef,
  type Values,
} from "@/lib/enquiry";
import { programs } from "@/data/programs";

type Status = "idle" | "submitting" | "success" | "not_configured" | "error";

const inputCls =
  "mt-1.5 block w-full rounded-lg border border-line bg-white px-3.5 py-2.5 sm:py-3 text-base sm:text-[0.95rem] text-ink placeholder:text-muted/60 focus:border-violet focus:outline-none focus:ring-2 focus:ring-violet/20 aria-[invalid=true]:border-red-600 transition-all";

export default function EnquiryForm({
  variant,
  submitLabel,
  id,
}: {
  variant: EnquiryVariant;
  submitLabel: string;
  id: string;
}) {
  const fields = fieldsByVariant[variant];
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMsg, setServerMsg] = useState("");

  // Pre-select the programme when arriving from "Enquire about this program" links.
  useEffect(() => {
    if (variant !== "college") return;
    const slug = new URLSearchParams(window.location.search).get("program");
    const match = programs.find((p) => p.slug === slug);
    const select = formRef.current?.elements.namedItem("program") as HTMLSelectElement | null;
    if (match && select) select.value = match.fullTitle ?? match.title;
  }, [variant]);

  function collect(): Values {
    const data = new FormData(formRef.current!);
    const out: Values = {};
    data.forEach((v, k) => (out[k] = String(v)));
    return out;
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "submitting") return;
    const values = collect();
    const found = validateEnquiry(variant, values);
    setErrors(found);
    if (Object.keys(found).length) {
      setStatus("idle");
      // Move focus to the first invalid field for keyboard / screen-reader users.
      const first = fields.find((f) => found[f.name]);
      (formRef.current?.elements.namedItem(first!.name) as HTMLElement | null)?.focus();
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ variant, values }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok) {
        setStatus("success");
        formRef.current?.reset();
      } else if (json.error === "not_configured") {
        setStatus("not_configured");
      } else if (json.error === "validation" && json.errors) {
        setErrors(json.errors);
        setStatus("idle");
      } else {
        setServerMsg("We couldn't send your enquiry. Please try again in a moment.");
        setStatus("error");
      }
    } catch {
      setServerMsg("Network problem – please check your connection and try again.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="rounded-2xl border border-violet-border bg-violet-subtle p-8 text-center">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-violet-dark text-white">
          <Icon name="check" className="h-6 w-6" strokeWidth={2.2} />
        </span>
        <h3 className="mt-4 text-xl font-bold text-navy">Thank you – your enquiry has been sent.</h3>
        <p className="mt-2 text-muted">Our team will review it and get back to you.</p>
        <button type="button" onClick={() => setStatus("idle")} className="mt-6 text-sm font-semibold text-violet-dark underline underline-offset-4">
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate aria-describedby={`${id}-hint`} id={id}>
      <p id={`${id}-hint`} className="mb-5 text-sm text-muted">
        Fields marked <span className="font-semibold text-red-700">*</span> are required.
      </p>

      <div className="grid gap-5 sm:grid-cols-2">
        {fields.map((f) => (
          <Field key={f.name} def={f} formId={id} error={errors[f.name]} />
        ))}
      </div>

      {/* Honeypot: hidden from people, visible to simple bots */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div aria-live="polite" className="mt-5">
        {status === "not_configured" && (
          <Notice tone="warn" title="Online enquiries aren't switched on yet.">
            Your message was <strong>not</strong> sent. Please contact us directly at{" "}
            {brand.contact.emailHref ? <a className="underline" href={brand.contact.emailHref}>{brand.contact.email}</a> : <span>{brand.contact.email}</span>}.
          </Notice>
        )}
        {status === "error" && <Notice tone="error" title="Something went wrong.">{serverMsg}</Notice>}
        {Object.keys(errors).length > 0 && status === "idle" && (
          <Notice tone="error" title="Please fix the highlighted fields and try again." />
        )}
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-violet-dark px-6 py-3 font-semibold text-white shadow-sm shadow-violet-dark/20 transition-all hover:bg-navy disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
      >
        {status === "submitting" ? (
          <>
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden="true" />
            Sending…
          </>
        ) : (
          <>
            {submitLabel}
            <Icon name="arrow" className="h-4 w-4" />
          </>
        )}
      </button>
    </form>
  );
}

function Notice({ tone, title, children }: { tone: "warn" | "error"; title: string; children?: React.ReactNode }) {
  const cls = tone === "warn" ? "border-amber-300 bg-amber-50 text-amber-900" : "border-red-300 bg-red-50 text-red-900";
  return (
    <div role={tone === "error" ? "alert" : "status"} className={`flex gap-3 rounded-lg border p-4 text-sm ${cls}`}>
      <Icon name="alert" className="mt-0.5 h-5 w-5 shrink-0" />
      <div>
        <p className="font-semibold">{title}</p>
        {children && <p className="mt-1">{children}</p>}
      </div>
    </div>
  );
}

function Field({ def, formId, error }: { def: FieldDef; formId: string; error?: string }) {
  const id = `${formId}-${def.name}`;
  const errId = `${id}-error`;
  const common = {
    id,
    name: def.name,
    required: def.required,
    "aria-required": def.required,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errId : undefined,
    autoComplete: def.autoComplete,
    className: `${inputCls} ${error ? "border-red-600" : "border-line"}`,
  } as const;

  return (
    <div className={def.full ? "sm:col-span-2" : ""}>
      <label htmlFor={id} className="block text-sm font-medium text-navy">
        {def.label}
        {def.required && <span className="ml-0.5 text-red-700" aria-hidden="true">*</span>}
      </label>
      {def.type === "textarea" ? (
        <textarea {...common} rows={4} placeholder={def.placeholder} maxLength={2000} />
      ) : def.type === "select" ? (
        <select {...common} defaultValue="">
          <option value="" disabled>Select a program</option>
          {def.options!.map((o) => (
            <option key={o} value={o}>{o}</option>
          ))}
        </select>
      ) : (
        <input
          {...common}
          type={def.type}
          placeholder={def.placeholder}
          inputMode={def.type === "number" ? "numeric" : def.type === "tel" ? "tel" : undefined}
          min={def.type === "number" ? 1 : undefined}
        />
      )}
      {error && (
        <p id={errId} className="mt-1.5 text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

