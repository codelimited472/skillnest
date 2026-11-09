import { NextResponse } from "next/server";
import { fieldsByVariant, validateEnquiry, type EnquiryVariant, type Values } from "@/lib/enquiry";

/**
 * Enquiry endpoint.
 *
 * Delivery is only attempted when you configure ONE of these in your environment
 * (see .env.example and README.md):
 *   A) Email via Resend:  RESEND_API_KEY + ENQUIRY_TO_EMAIL + ENQUIRY_FROM_EMAIL
 *   B) Webhook:           ENQUIRY_WEBHOOK_URL   (receives the enquiry as JSON)
 *
 * If neither is configured the API answers 503 "not_configured" – it never
 * pretends an enquiry was delivered.
 */

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export async function POST(request: Request) {
  let body: { variant?: string; values?: Values };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_request" }, { status: 400 });
  }

  const variant = body.variant as EnquiryVariant;
  if (variant !== "college" && variant !== "contact") {
    return NextResponse.json({ error: "invalid_request" }, { status: 400 });
  }
  const values = body.values ?? {};

  // Honeypot – bots fill hidden fields. Pretend nothing happened.
  if (values.website) return NextResponse.json({ ok: true });

  const errors = validateEnquiry(variant, values);
  if (Object.keys(errors).length) {
    return NextResponse.json({ error: "validation", errors }, { status: 422 });
  }

  const fields = fieldsByVariant[variant];
  const clean: Record<string, string> = {};
  for (const f of fields) clean[f.label] = (values[f.name] ?? "").trim();

  const { RESEND_API_KEY, ENQUIRY_TO_EMAIL, ENQUIRY_FROM_EMAIL, ENQUIRY_WEBHOOK_URL } = process.env;
  const subject = `[Website] ${variant === "college" ? "Training proposal request" : "Contact enquiry"} – ${clean["College Name"] || clean["Institution / Organisation"] || "New enquiry"}`;

  try {
    if (RESEND_API_KEY && ENQUIRY_TO_EMAIL && ENQUIRY_FROM_EMAIL) {
      const html = `<h2>${esc(subject)}</h2><table cellpadding="6">${Object.entries(clean)
        .map(([k, v]) => `<tr><td><strong>${esc(k)}</strong></td><td>${esc(v).replace(/\n/g, "<br>")}</td></tr>`)
        .join("")}</table>`;
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: ENQUIRY_FROM_EMAIL,
          to: ENQUIRY_TO_EMAIL.split(",").map((s) => s.trim()),
          reply_to: values.email,
          subject,
          html,
        }),
      });
      if (!res.ok) throw new Error(`Resend responded ${res.status}`);
      return NextResponse.json({ ok: true });
    }

    if (ENQUIRY_WEBHOOK_URL) {
      const res = await fetch(ENQUIRY_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subject, variant, submittedAt: new Date().toISOString(), fields: clean }),
      });
      if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
      return NextResponse.json({ ok: true });
    }
  } catch (err) {
    console.error("Enquiry delivery failed:", err);
    return NextResponse.json({ error: "delivery_failed" }, { status: 502 });
  }

  return NextResponse.json({ error: "not_configured" }, { status: 503 });
}

