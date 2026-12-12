"use client";

import { useRef, useState } from "react";
import type { FormEvent } from "react";
import { prepareProposalEmail, proposalConsent, proposalRecipient, proposalSubject } from "@/lib/website-proposal";

export default function WebsiteProposalForm() {
  const [uid, setUid] = useState("");
  const [consent, setConsent] = useState(false);
  const [prepared, setPrepared] = useState<ReturnType<typeof prepareProposalEmail>>(null);
  const result = useRef<HTMLHeadingElement>(null);

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = consent ? prepareProposalEmail(uid) : null;
    setPrepared(email);
    if (email) requestAnimationFrame(() => result.current?.focus());
  }

  return (
    <>
      <form className="space-y-6" onSubmit={prepare}>
        <div>
          <label htmlFor="proposal-uid" className="block font-semibold text-slate-900">
            Schweizer Unternehmens-Identifikationsnummer (UID)
          </label>
          <p id="proposal-uid-hint" className="mt-1 text-sm text-slate-600">
            Die UID dient zur eindeutigen Zuordnung Ihrer Firma.{" "}
            <a className="text-accent underline" href="https://www.uid.admin.ch/">
              Im UID-Register nachsehen
            </a>
          </p>
          <input
            type="text"
            id="proposal-uid"
            name="uid"
            value={uid}
            placeholder="CHE-123.456.789"
            pattern="[Cc][Hh][Ee]-[0-9]{3}\.[0-9]{3}\.[0-9]{3}"
            maxLength={15}
            autoComplete="off"
            spellCheck={false}
            aria-describedby="proposal-uid-hint"
            required
            className="mt-3 w-full max-w-sm rounded-xl border border-slate-400 px-4 py-3"
            onChange={(event) => { setUid(event.target.value); setPrepared(null); }}
          />
        </div>
        <label htmlFor="proposal-consent" className="flex items-start gap-3 rounded-xl bg-surface p-4 text-slate-800">
          <input
            type="checkbox"
            id="proposal-consent"
            name="consent"
            checked={consent}
            required
            className="mt-1 size-5 shrink-0 accent-accent"
            onChange={(event) => { setConsent(event.target.checked); setPrepared(null); }}
          />
          <span>{proposalConsent}</span>
        </label>
        <button type="submit" className="rounded-xl bg-accent px-5 py-3 font-semibold text-white hover:bg-navy">
          E-Mail vorbereiten
        </button>
      </form>

      {prepared && (
        <section className="mt-8 rounded-2xl border border-blue-200 bg-blue-50 p-5" aria-labelledby="proposal-ready">
          <h2 id="proposal-ready" ref={result} tabIndex={-1} className="text-lg font-bold text-slate-900">
            Ihre E-Mail ist vorbereitet
          </h2>
          <p className="mt-2 text-slate-700">
            Öffnen Sie Ihr E-Mail-Programm und senden Sie die Nachricht von Ihrer Firmenadresse.
            Verwenden Sie eine Adresse mit der Domain Ihrer Firmenwebsite. Senden Sie den vorbereiteten Text ohne Signatur.
          </p>
          <a className="mt-4 inline-flex rounded-xl bg-accent px-5 py-3 font-semibold text-white hover:bg-navy" href={prepared.href}>
            E-Mail-Programm öffnen
          </a>
          <details className="mt-4 text-sm text-slate-700">
            <summary className="cursor-pointer font-semibold">Nachricht im Webmail verfassen</summary>
            <dl className="mt-3 space-y-2">
              <div><dt className="font-semibold">An</dt><dd>{proposalRecipient}</dd></div>
              <div><dt className="font-semibold">Betreff</dt><dd>{proposalSubject}</dd></div>
              <div><dt className="font-semibold">Nachricht</dt><dd className="whitespace-pre-wrap">{prepared.body}</dd></div>
            </dl>
          </details>
        </section>
      )}
    </>
  );
}