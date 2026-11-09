import { programs } from "@/data/programs";

export type EnquiryVariant = "college" | "contact";

export interface FieldDef {
  name: string;
  label: string;
  type: "text" | "email" | "tel" | "number" | "select" | "textarea";
  required: boolean;
  autoComplete?: string;
  placeholder?: string;
  options?: string[];
  full?: boolean;
}

export const programOptions = [
  ...programs.map((p) => p.fullTitle ?? p.title),
  "Multiple programs / Not sure yet",
];

export const fieldsByVariant: Record<EnquiryVariant, FieldDef[]> = {
  college: [
    { name: "collegeName", label: "College Name", type: "text", required: true, autoComplete: "organization" },
    { name: "contactPerson", label: "Contact Person", type: "text", required: true, autoComplete: "name" },
    { name: "designation", label: "Designation", type: "text", required: true, autoComplete: "organization-title", placeholder: "e.g. Training & Placement Officer" },
    { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
    { name: "phone", label: "Phone Number", type: "tel", required: true, autoComplete: "tel" },
    { name: "location", label: "Location", type: "text", required: true, autoComplete: "address-level2", placeholder: "City, State" },
    { name: "students", label: "Number of Students", type: "number", required: true, placeholder: "Approximate batch size" },
    { name: "program", label: "Preferred Training Program", type: "select", required: true, options: programOptions },
    { name: "message", label: "Message", type: "textarea", required: false, full: true, placeholder: "Tell us about your students, timelines or specific requirements (optional)" },
  ],
  contact: [
    { name: "contactPerson", label: "Your Name", type: "text", required: true, autoComplete: "name" },
    { name: "collegeName", label: "Institution / Organisation", type: "text", required: true, autoComplete: "organization" },
    { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
    { name: "phone", label: "Phone Number", type: "tel", required: true, autoComplete: "tel" },
    { name: "message", label: "How can we help?", type: "textarea", required: true, full: true },
  ],
};

export type Values = Record<string, string>;
export type Errors = Record<string, string>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Shared by the browser form and the API route so both enforce the same rules. */
export function validateEnquiry(variant: EnquiryVariant, values: Values): Errors {
  const errors: Errors = {};
  for (const f of fieldsByVariant[variant]) {
    const v = (values[f.name] ?? "").trim();
    if (f.required && !v) {
      errors[f.name] = `${f.label} is required.`;
      continue;
    }
    if (!v) continue;
    if (f.type === "email" && !EMAIL_RE.test(v)) errors[f.name] = "Enter a valid email address.";
    if (f.type === "tel") {
      const digits = v.replace(/[\s()+-]/g, "");
      if (!/^\d{10,15}$/.test(digits)) errors[f.name] = "Enter a valid phone number (10–15 digits).";
    }
    if (f.type === "number") {
      const n = Number(v);
      if (!Number.isInteger(n) || n < 1 || n > 100000) errors[f.name] = "Enter a whole number greater than 0.";
    }
    if (f.type === "select" && f.options && !f.options.includes(v)) errors[f.name] = "Choose an option from the list.";
    if (v.length > 2000) errors[f.name] = "Please keep this under 2000 characters.";
  }
  return errors;
}

