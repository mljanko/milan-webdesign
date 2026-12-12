import type { Metadata } from "next";
import Link from "next/link";
import WebsiteProposalForm from "@/components/WebsiteProposalForm";

export const metadata: Metadata = {
  title: "Website-Vorschlag für Schweizer KMU anfragen",
  description: "Fragen Sie einen unverbindlichen Website-Vorschlag für Ihr Schweizer KMU bei Milan Webdesign an.",
  alternates: { canonical: "/website-vorschlag" },
};

export default function WebsiteProposalPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-navy to-navy-light px-6 py-16 text-white md:py-24">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-4xl font-bold leading-tight md:text-5xl">Website-Vorschlag für Ihr KMU anfragen</h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-blue-100">
            Fragen Sie unverbindlich einen Vorschlag für den Webauftritt Ihres Schweizer Unternehmens an.
          </p>
        </div>
      </section>
      <section className="bg-white px-6 py-12 md:py-16">
        <div className="mx-auto max-w-3xl">
          <WebsiteProposalForm />
          <p className="mt-8 text-sm leading-relaxed text-slate-600">
            Milan Webdesign verwendet Ihre Firmenadresse und UID zur Bearbeitung dieser Anfrage und dokumentiert Ihre Zustimmung.
            Sie können Ihre Einwilligung jederzeit per E-Mail mit dem Betreff «Abmelden» widerrufen.{" "}
            <Link className="text-accent underline" href="/datenschutz">Datenschutzerklärung</Link>
          </p>
        </div>
      </section>
    </>
  );
}