import type { Metadata } from "next";
import Hero from "@/components/Hero";
import SectionTitle from "@/components/SectionTitle";
import DemoProjectCard from "@/components/DemoProjectCard";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  alternates: { canonical: "/referenzen" },
  title: {
    absolute: "Referenzen & Konzeptbeispiele | Milan Webdesign",
  },
  description:
    "Konzeptbeispiele für moderne Webseiten von Milan Webdesign – für Handwerker, Garagen, Gartenbau und kleine Schweizer KMU.",
  openGraph: {
    siteName: "Milan Webdesign",
    locale: "de_CH",
    type: "website",
    title: "Referenzen & Konzeptbeispiele | Milan Webdesign",
    description:
      "Konzeptbeispiele für moderne Webseiten von Milan Webdesign – für Handwerker, Garagen, Gartenbau und kleine Schweizer KMU.",
    url: "https://milan-webdesign.ch/referenzen",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Milan Webdesign – Moderne Websites für KMU",
      },
    ],
  },
};

const demoProjects = [
  {
    id: "handwerk",
    decisions: [
      { title: "Leistung zuerst", reason: "Eine kurze Leistungsübersicht hilft Besuchern zu erkennen, ob der Betrieb ihre Aufgabe übernehmen kann." },
      { title: "Arbeiten sichtbar machen", reason: "Bilder geplanter Arbeitsbeispiele geben der Leistung einen konkreten Rahmen. In einem Kundenprojekt kommen hier ausschliesslich echte, freigegebene Arbeiten zum Einsatz." },
      { title: "Anfrage mit Ausgangspunkt", reason: "Der Anfrage-Link nimmt das Handwerk-Konzept mit. Besucher können den Bezug im Formular ändern oder entfernen." },
    ],
    category: "Handwerk",
    title: "Konzept für einen Handwerksbetrieb",
    description:
      "Möglicher Online-Auftritt für einen lokalen Handwerksbetrieb: klare Leistungsübersicht, Referenzfotos und ein gut sichtbares Kontaktformular für direkte Anfragen.",
    benefit:
      "Ziel: Leistungen klar zeigen und mehr qualifizierte Anfragen erhalten.",
    tags: ["Website-Relaunch", "Kontaktformular", "SEO-Basis", "Mobilfreundlich"],
    imageSrc: "/references/ihr-handwerksbetrieb.png",
    imageAlt: "Konzept-Mockup für eine Handwerker-Webseite",
  },
  {
    id: "garage",
    decisions: [
      { title: "Services klar benennen", reason: "Eine gegliederte Serviceübersicht erleichtert die Suche nach dem passenden Werkstattangebot." },
      { title: "Besuch vorbereiten", reason: "Standort und Öffnungszeiten gehören zu den vorgesehenen Kerninformationen, damit die nächste Kontaktaufnahme einfacher wird." },
      { title: "Terminwunsch statt Buchungsversprechen", reason: "Das Konzept führt zu einer unverbindlichen Anfrage. Eine verbindliche Terminbuchung wird damit nicht vorgetäuscht." },
    ],
    category: "Automobil",
    title: "Konzept für eine Garage",
    description:
      "Mögliche Firmenwebsite für eine kleine Autowerkstatt: Startseite mit Leistungsübersicht, Öffnungszeiten, Standort und Direktkontakt.",
    benefit:
      "Ziel: Services verständlich präsentieren und Termin-Anfragen vereinfachen.",
    tags: [
      "Neue Firmenwebseite",
      "Lokale SEO",
      "Responsive Design",
      "Termin-Anfrage",
    ],
    imageSrc: "/references/ihre-garage.png",
    imageAlt: "Konzept-Mockup für eine Garage-Webseite",
  },
  {
    id: "gartenbau",
    decisions: [
      { title: "Arbeiten als Einstieg", reason: "Die Bildsprache soll zeigen, welche Art von Gartenarbeiten gemeint ist. Das Mockup dient zur Illustration und belegt keine ausgeführten Kundenprojekte." },
      { title: "Leistungen ordnen", reason: "Die geplante Gliederung nach Leistungen hilft Privat- und Gewerbekunden, ihr Anliegen einzuordnen." },
      { title: "Kontext mitnehmen", reason: "Der Anfrage-Link übernimmt das Gartenbau-Konzept. Im Formular bleibt Platz für die eigenen Wünsche, ohne einen Leistungsumfang vorzugeben." },
    ],
    category: "Gartenbau",
    title: "Konzept für einen Gartenbau-Betrieb",
    description:
      "Mögliche Website für einen Gartenbau-Betrieb mit Leistungsseite und einer übersichtlichen Angebotsstruktur für Privat- und Gewerbekunden.",
    benefit:
      "Ziel: Arbeiten visuell zeigen und Anfragen mit klaren Angaben erhalten.",
    tags: ["Referenzseiten", "Website-Relaunch", "SEO", "Mobilfreundlich"],
    imageSrc: "/references/gartenbau-muster.png",
    imageAlt: "Konzept-Mockup für eine Gartenbau-Webseite",
  },
];

export default function ReferenzenPage() {
  return (
    <>
      <Hero
        label="Referenzen"
        headline="Klare Webseiten für verschiedene Branchen"
        subheadline="Die folgenden Konzepte zeigen mögliche Webseiten für typische KMU-Branchen. Zu jedem Beispiel erläutere ich den Aufbau und den Weg zur Anfrage."
        primaryCta={{ label: "Eigenes Projekt anfragen", href: "/kontakt" }}
      />

      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 mb-12 text-sm text-amber-900">
            <strong>Transparenzhinweis:</strong> Die folgenden Beispiele sind
            Konzept- und Demo-Projekte. Sie zeigen mögliche Umsetzungen für
            typische Schweizer KMU. Echte Kundenreferenzen werden ergänzt,
            sobald erste Projekte abgeschlossen sind.
          </div>

          <SectionTitle
            label="Konzeptbeispiele"
            title="So könnte Ihre neue Website aussehen"
            description="Diese Konzeptbeispiele zeigen, wie eine moderne Website für typische Schweizer KMU aufgebaut sein kann – klar, mobilfreundlich und auf Anfragen ausgerichtet."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {demoProjects.map((project) => (
              <DemoProjectCard
                key={project.title}
                id={project.id}
                decisions={project.decisions}
                category={project.category}
                title={project.title}
                description={project.description}
                benefit={project.benefit}
                tags={project.tags}
                imageSrc={project.imageSrc}
                imageAlt={project.imageAlt}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-surface">
        <div className="max-w-3xl mx-auto text-center">
          <SectionTitle
            label="Ihr Projekt"
            title="Seien Sie unter den ersten Projekten"
            description="Ich starte jedes Projekt mit besonderer Sorgfalt. Wenn Sie eine klare, moderne Website möchten, freue ich mich auf Ihre unverbindliche Anfrage."
          />
        </div>
      </section>

      <CTASection
        title="Interesse an einer Zusammenarbeit?"
        description="Senden Sie mir eine unverbindliche Anfrage und wir besprechen, was ich für Ihre Website tun kann."
        primaryCta={{ label: "Unverbindlich anfragen", href: "/kontakt" }}
        secondaryCta={{ label: "Leistungen ansehen", href: "/leistungen" }}
      />
    </>
  );
}
