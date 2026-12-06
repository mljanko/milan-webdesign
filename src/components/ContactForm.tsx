"use client";

import { useRef, useState } from "react";
import { CONTACT_PROJECTS } from "@/lib/contact-projects";
import { validateContact, type ContactErrors } from "@/lib/contact-validation";
import {
  BUDGET_SELECT_OPTIONS,
  DEFAULT_BUDGET_OPTION,
  PACKAGE_SELECT_OPTIONS,
  getPackageOptionByLabel,
} from "@/lib/contact-packages";

const services = [
  "Website-Relaunch",
  "Neue Firmenwebseite",
  "Landingpage",
  "SEO-Optimierung",
  "Wartung und Betreuung",
  "Anderes",
];

type Status = "idle" | "loading" | "success" | "error";

const sendErrorMessage =
  "Die Nachricht konnte leider nicht gesendet werden. Bitte schreiben Sie direkt an info@milan-webdesign.ch.";

export default function ContactForm({
  initialPackage = "",
  initialProject = "",
}: {
  initialPackage?: string;
  initialProject?: string;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [selectedPackage, setSelectedPackage] = useState(initialPackage);
  const [selectedBudget, setSelectedBudget] = useState(DEFAULT_BUDGET_OPTION);
  const [selectedProject, setSelectedProject] = useState(initialProject);
  const [fieldErrors, setFieldErrors] = useState<ContactErrors>({});
  const successRef = useRef<HTMLDivElement>(null);

  function handlePackageChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const nextPackage = e.currentTarget.value;
    setSelectedPackage(nextPackage);
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg("");

    const form = e.currentTarget;
    const values = new FormData(form);
    const validationErrors = validateContact({ name, email, nachricht: message, website: String(values.get("website") ?? "") });
    setFieldErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setErrorMsg("Bitte prüfen Sie die markierten Felder. Ihre Eingaben bleiben erhalten.");
      setStatus("error");
      const firstField = Object.keys(validationErrors)[0];
      (form.elements.namedItem(firstField) as HTMLElement | null)?.focus();
      return;
    }

    setStatus("loading");

    const formData = Object.fromEntries(new FormData(form));
    const data = {
      ...formData,
      name: name.trim(),
      email: email.trim(),
      paket: selectedPackage,
      budget: selectedBudget,
      referenz: selectedProject,
      nachricht: message.trim(),
    };

    try {
      const endpoint = new URL("/api/contact", window.location.origin);
      const res = await fetch(endpoint.toString(), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        cache: "no-store",
        body: JSON.stringify(data),
      });

      if (res.ok) {
        setStatus("success");
        requestAnimationFrame(() => successRef.current?.focus());
      } else {
        const json = await res.json().catch(() => ({}));
        console.error("[contact] API submission failed", {
          status: res.status,
          error: (json as { error?: string }).error,
        });
        setErrorMsg(
          (json as { error?: string }).error ?? sendErrorMessage
        );
        setStatus("error");
      }
    } catch (error) {
      console.error("[contact] Request did not reach the contact API", error);
      setErrorMsg(sendErrorMessage);
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div ref={successRef} tabIndex={-1} role="status" className="bg-blue-50 border border-blue-100 rounded-2xl p-10 text-center">
        <div className="w-14 h-14 bg-accent rounded-full flex items-center justify-center mx-auto mb-5">
          <svg
            className="w-7 h-7 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-slate-900 mb-2">
          Vielen Dank für Ihre Anfrage!
        </h3>
        <p className="text-slate-600 leading-relaxed">
          Ihre Nachricht ist bei mir angekommen. Ich melde mich in der Regel
          innert <strong>24–48 Stunden</strong> bei Ihnen.
        </p>
        <p className="mt-5 text-sm text-slate-500">
          Oder direkt schreiben:{" "}
          <a
            href="mailto:info@milan-webdesign.ch"
            className="text-accent hover:underline font-medium"
          >
            info@milan-webdesign.ch
          </a>
        </p>
      </div>
    );
  }

  const fieldClass =
    "w-full border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-accent transition-colors bg-white";
  const selectedPackageOption = getPackageOptionByLabel(selectedPackage);
  const fieldA11y = (field: keyof ContactErrors) => ({
    "aria-invalid": Boolean(fieldErrors[field]),
    "aria-describedby": fieldErrors[field] ? `${field}-error` : undefined,
  });
  const fieldError = (field: keyof ContactErrors) => fieldErrors[field] ? (
    <p id={`${field}-error`} className="mt-2 text-sm text-red-700">{fieldErrors[field]}</p>
  ) : null;

  return (
    <form onSubmit={handleSubmit} className="relative space-y-5" noValidate aria-busy={status === "loading"}>
      <div
        className="pointer-events-none absolute -left-[9999px] top-auto h-px w-px overflow-hidden opacity-0"
        aria-hidden="true"
        style={{
          position: "absolute",
          left: "-9999px",
          top: "auto",
          width: "1px",
          height: "1px",
          overflow: "hidden",
          opacity: 0,
          pointerEvents: "none",
        }}
      >
        <input
          id="contactMeta"
          name="contactMeta"
          type="text"
          aria-hidden="true"
          aria-label="Optionales Zusatzfeld"
          tabIndex={-1}
          autoComplete="off"
          className="h-px w-px border-0 p-0"
        />
      </div>

      <div>
        <label
          htmlFor="paket"
          className="block text-sm font-medium text-slate-700 mb-1.5"
        >
          Gewünschtes Paket
        </label>
        <select
          id="paket"
          name="paket"
          className={fieldClass}
          value={selectedPackage}
          onChange={handlePackageChange}
        >
          <option value="">Bitte auswählen</option>
          {PACKAGE_SELECT_OPTIONS.map((pkg) => (
            <option key={pkg} value={pkg}>
              {pkg}
            </option>
          ))}
        </select>
        {selectedPackageOption && (
          <p className="mt-3 rounded-xl border border-blue-100 bg-blue-50 px-4 py-3 text-sm text-navy">
            <strong>Paket-Richtpreis: {selectedPackageOption.price}</strong><br />
            Der genaue Umfang und Preis werden in der Offerte vereinbart. Eine eigene Budgetangabe ist freiwillig.
          </p>
        )}
      </div>

      <div>
        <label htmlFor="referenz" className="mb-1.5 block text-sm font-medium text-slate-700">
          Ihr Interesse am Konzept (optional)
        </label>
        <select id="referenz" name="referenz" className={fieldClass} value={selectedProject} onChange={(e) => setSelectedProject(e.currentTarget.value)} aria-describedby="referenz-hint">
          <option value="">Kein Konzeptbezug</option>
          {CONTACT_PROJECTS.map((project) => <option key={project.id} value={project.id}>{project.label}</option>)}
        </select>
        <p id="referenz-hint" className="mt-2 text-sm text-slate-500">Sie können das Beispiel ändern oder den Bezug mit «Kein Konzeptbezug» entfernen.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-slate-700 mb-1.5"
          >
            Name <span className="text-accent">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            maxLength={150}
            {...fieldA11y("name")}
            autoComplete="name"
            className={fieldClass}
            placeholder="Max Mustermann"
            value={name}
            onChange={(e) => setName(e.currentTarget.value)}
          />
          {fieldError("name")}
        </div>
        <div>
          <label
            htmlFor="firma"
            className="block text-sm font-medium text-slate-700 mb-1.5"
          >
            Firma
          </label>
          <input
            id="firma"
            name="firma"
            type="text"
            autoComplete="organization"
            maxLength={200}
            className={fieldClass}
            placeholder="Musterfirma GmbH"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="email"
          className="block text-sm font-medium text-slate-700 mb-1.5"
        >
          E-Mail <span className="text-accent">*</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          inputMode="email"
          maxLength={254}
          {...fieldA11y("email")}
          required
          autoComplete="email"
          className={fieldClass}
          placeholder="max@musterfirma.ch"
          value={email}
          onChange={(e) => setEmail(e.currentTarget.value)}
        />
        {fieldError("email")}
      </div>

      <div>
        <label
          htmlFor="website"
          className="block text-sm font-medium text-slate-700 mb-1.5"
        >
          Aktuelle Webseite
        </label>
        <input
          id="website"
          name="website"
          type="text"
          inputMode="url"
          maxLength={2048}
          {...fieldA11y("website")}
          autoComplete="url"
          className={fieldClass}
          placeholder="https://www.meinefirma.ch"
        />
        {fieldError("website")}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="leistung"
            className="block text-sm font-medium text-slate-700 mb-1.5"
          >
            Gewünschte Leistung
          </label>
          <select id="leistung" name="leistung" className={fieldClass}>
            <option value="">Bitte wählen ...</option>
            {services.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label
            htmlFor="budget"
            className="block text-sm font-medium text-slate-700 mb-1.5"
          >
            Budget (optional)
          </label>
          <select
            id="budget"
            name="budget"
            className={fieldClass}
            value={selectedBudget}
            onChange={(e) => setSelectedBudget(e.currentTarget.value)}
            aria-describedby="budget-hint"
          >
            <option value="">Noch nicht festgelegt / keine Angabe</option>
            {BUDGET_SELECT_OPTIONS.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
          <p id="budget-hint" className="mt-2 text-sm text-slate-500">Ihr eigener Budgetrahmen, unabhängig vom gewählten Paket.</p>
        </div>
      </div>

      <div>
        <label
          htmlFor="nachricht"
          className="block text-sm font-medium text-slate-700 mb-1.5"
        >
          Nachricht <span className="text-accent">*</span>
        </label>
        <textarea
          id="nachricht"
          name="nachricht"
          required
          maxLength={10000}
          {...fieldA11y("nachricht")}
          rows={5}
          className={`${fieldClass} resize-y`}
          placeholder="Beschreiben Sie kurz, was Sie sich vorstellen ..."
          value={message}
          onChange={(e) => setMessage(e.currentTarget.value)}
        />
        {fieldError("nachricht")}
      </div>

      {status === "error" && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {errorMsg}
        </div>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full bg-accent hover:bg-accent-dark disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-4 rounded-xl transition-colors text-base"
      >
        {status === "loading" ? "Wird gesendet ..." : "Anfrage senden"}
      </button>

      <p className="text-xs text-slate-500 text-center">
        Ihre Anfrage ist unverbindlich. Informationen zum Umgang mit Ihren Angaben finden Sie im{" "}
        <a href="/datenschutz" className="text-accent underline underline-offset-2">Datenschutz</a>.
        <br />
        Alternativ direkt per E-Mail:{" "}
        <a
          href="mailto:info@milan-webdesign.ch"
          className="text-accent underline underline-offset-2"
        >
          info@milan-webdesign.ch
        </a>
      </p>
    </form>
  );
}
