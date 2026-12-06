import { NextRequest } from "next/server";
import { Resend } from "resend";
import { getContactProject } from "@/lib/contact-projects";
import { normalizeWebsite, validateContact } from "@/lib/contact-validation";
import {
  PACKAGE_SELECT_OPTIONS,
  BUDGET_SELECT_OPTIONS,
  getPackageOptionByLabel,
} from "@/lib/contact-packages";

const FALLBACK_CONTACT_EMAIL = "info@milan-webdesign.ch";
const FROM =
  process.env.CONTACT_FROM_EMAIL ||
  "Milan Webdesign <kontakt@milan-webdesign.ch>";
const TO = process.env.CONTACT_TO_EMAIL || FALLBACK_CONTACT_EMAIL;
const PACKAGE_OPTIONS = new Set(PACKAGE_SELECT_OPTIONS);

type ContactPayload = {
  name?: unknown;
  firma?: unknown;
  email?: unknown;
  phone?: unknown;
  telefon?: unknown;
  tel?: unknown;
  website?: unknown;
  paket?: unknown;
  leistung?: unknown;
  budget?: unknown;
  referenz?: unknown;
  nachricht?: unknown;
  contactMeta?: unknown;
  addressLine2?: unknown;
};

export async function POST(req: NextRequest) {
  let body: ContactPayload;

  try {
    const raw = await req.text();
    if (raw.length > 30000) return Response.json({ error: "Die Anfrage ist zu gross." }, { status: 413 });
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("Invalid payload");
    body = parsed as ContactPayload;
  } catch {
    return Response.json({ error: "Ungültige Anfrage." }, { status: 400 });
  }

  if (text(body.contactMeta) || text(body.addressLine2)) {
    return Response.json({ ok: true });
  }

  const name = text(body.name);
  const firma = text(body.firma);
  const email = text(body.email);
  const phone = text(body.phone) || text(body.telefon) || text(body.tel);
  const website = text(body.website);
  const paketValue = text(body.paket);
  const paket = PACKAGE_OPTIONS.has(paketValue) ? paketValue : "";
  const packageOption = getPackageOptionByLabel(paket);
  const leistung = text(body.leistung);
  const budget = text(body.budget);
  const projectValue = text(body.referenz);
  const project = getContactProject(projectValue);
  const nachricht = text(body.nachricht);

  const errors = validateContact({ name, email, website, nachricht });
  if (Object.keys(errors).length || firma.length > 200 || phone.length > 100 || leistung.length > 200) {
    return Response.json(
      { error: Object.values(errors).join(" ") || "Bitte kürzen Sie Ihre Angaben.", fields: errors },
      { status: 422 }
    );
  }

  if ((paketValue && !paket) || (budget && !BUDGET_SELECT_OPTIONS.includes(budget)) || (projectValue && !project)) {
    return Response.json({ error: "Bitte prüfen Sie Paket, Budget und Konzeptauswahl." }, { status: 422 });
  }

  const normalizedWebsite = normalizeWebsite(website);
  if (website && !normalizedWebsite) {
    return Response.json(
      { error: "Bitte geben Sie eine gültige Website-Adresse ein." },
      { status: 422 }
    );
  }

  // Deploy Previews must never send real contact emails, even if credentials are inherited.
  if (process.env.MILAN_PREVIEW_BUILD === "true" || process.env.CONTEXT === "deploy-preview" || process.env.CONTEXT === "branch-deploy") {
    return Response.json({ error: "Dies ist eine Vorschau. Der Nachrichtenversand ist hier deaktiviert; Ihre Eingaben bleiben erhalten." }, { status: 503 });
  }

  if (!process.env.RESEND_API_KEY) {
    return Response.json(
      {
        error:
          "Die Nachricht konnte leider nicht gesendet werden. Bitte schreiben Sie direkt an info@milan-webdesign.ch.",
      },
      { status: 503 }
    );
  }

  const subject = packageOption
    ? `Neue Anfrage – ${packageOption.packageLabel}`
    : `Neue Anfrage von ${name}${firma ? ` (${firma})` : ""}`;
  const html = `
<table style="font-family:sans-serif;font-size:15px;line-height:1.6;color:#1e293b;max-width:600px">
  <tr><td style="padding:24px 0 8px"><strong>Name</strong><br>${esc(name)}</td></tr>
  ${firma ? `<tr><td style="padding:8px 0"><strong>Firma</strong><br>${esc(firma)}</td></tr>` : ""}
  <tr><td style="padding:8px 0"><strong>E-Mail</strong><br><a href="mailto:${esc(email)}">${esc(email)}</a></td></tr>
  ${phone ? `<tr><td style="padding:8px 0"><strong>Telefon</strong><br>${esc(phone)}</td></tr>` : ""}
  ${normalizedWebsite ? `<tr><td style="padding:8px 0"><strong>Website</strong><br><a href="${esc(normalizedWebsite)}">${esc(normalizedWebsite)}</a></td></tr>` : ""}
  ${paket ? `<tr><td style="padding:8px 0"><strong>Gewünschtes Paket</strong><br>${esc(paket)}</td></tr>` : ""}
  ${packageOption ? `<tr><td style="padding:8px 0"><strong>Paket-Richtpreis</strong><br>${esc(packageOption.price)}</td></tr>` : ""}
  ${project ? `<tr><td style="padding:8px 0"><strong>Interesse am Konzept</strong><br>${esc(project.label)}</td></tr>` : ""}
  ${leistung ? `<tr><td style="padding:8px 0"><strong>Gewünschte Leistung</strong><br>${esc(leistung)}</td></tr>` : ""}
  <tr><td style="padding:8px 0"><strong>Eigenes Budget (optional)</strong><br>${esc(budget || "Keine Angabe")}</td></tr>
  <tr><td style="padding:8px 0 24px"><strong>Nachricht</strong><br><pre style="white-space:pre-wrap;font-family:inherit;margin:4px 0 0">${esc(nachricht)}</pre></td></tr>
  <tr><td style="padding-top:16px;border-top:1px solid #e2e8f0;font-size:12px;color:#94a3b8">
    Gesendet über das Kontaktformular auf milan-webdesign.ch
  </td></tr>
</table>
  `.trim();
  const plainText = [
    `Name: ${name}`,
    firma ? `Firma: ${firma}` : "",
    `E-Mail: ${email}`,
    phone ? `Telefon: ${phone}` : "",
    normalizedWebsite ? `Website: ${normalizedWebsite}` : "",
    paket ? `Gewünschtes Paket: ${paket}` : "",
    packageOption ? `Paket-Richtpreis: ${packageOption.price}` : "",
    project ? `Interesse am Konzept: ${project.label}` : "",
    leistung ? `Gewünschte Leistung: ${leistung}` : "",
    `Eigenes Budget (optional): ${budget || "Keine Angabe"}`,
    "",
    "Nachricht:",
    nachricht,
    "",
    "Gesendet über das Kontaktformular auf milan-webdesign.ch",
  ]
    .filter((line) => line !== "")
    .join("\n");

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: FROM,
      to: TO,
      replyTo: email,
      subject,
      html,
      text: plainText,
    });

    if (error) {
      console.error("[contact] Resend error:", error);
      return Response.json(
        {
          error:
            "Die Nachricht konnte leider nicht gesendet werden. Bitte schreiben Sie direkt an info@milan-webdesign.ch.",
        },
        { status: 502 }
      );
    }
  } catch (error) {
    console.error("[contact] Unexpected send error:", error);
    return Response.json(
      {
        error:
          "Die Nachricht konnte leider nicht gesendet werden. Bitte schreiben Sie direkt an info@milan-webdesign.ch.",
      },
      { status: 502 }
    );
  }

  return Response.json({ ok: true });
}

function text(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function esc(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
