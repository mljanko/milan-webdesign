import Image from "next/image";
import Link from "next/link";

export default function HomeHero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#071B31] text-white">
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_76%_58%,#0D335B_0%,#071B31_46%,#04172A_100%)]" />
      <div className="mx-auto grid max-w-[1440px] items-center gap-8 px-6 py-16 sm:px-10 sm:py-20 lg:grid-cols-[1.1fr_1fr] lg:gap-0 lg:py-24">
        <div className="relative z-10">
          <p className="mb-6 text-sm font-bold uppercase tracking-[0.16em] text-accent-light md:text-base">Webdesign Arbon · Thurgau · Ostschweiz</p>
          <h1 className="mb-6 text-[clamp(2.25rem,4.1vw,3.75rem)] font-extrabold leading-[1.2]">Moderne Webseiten<br />für kleine Schweizer Firmen</h1>
          <p className="max-w-2xl text-lg leading-relaxed text-slate-100 md:text-xl">Ich modernisiere veraltete Firmenwebseiten und erstelle klare, schnelle und mobilfreundliche Webseiten für KMU, Handwerk und lokale Unternehmen.</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/kontakt#anfrage" className="rounded-xl bg-accent px-6 py-3.5 font-semibold text-white hover:bg-accent-dark">Website kostenlos prüfen lassen</Link>
            <Link href="/referenzen" className="rounded-xl border border-blue-300/50 px-6 py-3.5 font-semibold text-white hover:bg-white/10">Konzeptbeispiele ansehen</Link>
          </div>
        </div>
        <Image src="/brand/milan-hero-devices.png" alt="" width={920} height={649} priority sizes="(min-width: 1440px) 640px, (min-width: 1024px) 46vw, 100vw" className="mx-auto h-auto w-full max-w-2xl" aria-hidden="true" />
      </div>
    </section>
  );
}
