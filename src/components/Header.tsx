"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/leistungen", label: "Leistungen" },
  { href: "/preise", label: "Preise" },
  { href: "/referenzen", label: "Referenzen" },
  { href: "/ueber-mich", label: "Über mich" },
  { href: "/kontakt", label: "Kontakt" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white shadow-sm" onKeyDown={(event) => {
      if (event.key === "Escape" && mobileOpen) {
        setMobileOpen(false);
        menuButton.current?.focus();
      }
    }}>
      <div className="mx-auto flex min-h-[72px] max-w-[1440px] items-center justify-between gap-6 px-5 py-3 sm:px-8 lg:min-h-[104px]">
        <Link href="/" className="shrink-0" onClick={() => setMobileOpen(false)} aria-label="Zur Startseite von Milan Webdesign">
          <Image src="/brand/milan-logo-horizontal.png" alt="" width={660} height={156} priority sizes="(min-width: 1024px) 240px, 200px" className="h-auto w-[200px] max-w-[65vw] lg:w-[240px]" />
        </Link>
        <nav aria-label="Hauptnavigation" className="hidden items-center gap-5 lg:flex xl:gap-8">
          {navLinks.map((link) => <Link key={link.href} href={link.href} aria-current={pathname === link.href ? "page" : undefined} className={`py-3 text-sm font-semibold transition-colors hover:text-accent ${pathname === link.href ? "text-accent" : "text-navy"}`}>{link.label}</Link>)}
          <Link href="/kontakt" className="rounded-xl bg-accent px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-accent-dark">Kostenlos anfragen</Link>
        </nav>
        <button ref={menuButton} type="button" className="rounded-lg p-3 text-navy hover:bg-slate-100 lg:hidden" onClick={() => setMobileOpen(!mobileOpen)} aria-label={mobileOpen ? "Menü schliessen" : "Menü öffnen"} aria-expanded={mobileOpen} aria-controls="mobile-menu">
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={mobileOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} /></svg>
        </button>
      </div>
      {mobileOpen && <nav id="mobile-menu" aria-label="Mobile Navigation" className="max-h-[calc(100svh-80px)] overflow-y-auto border-t border-slate-200 bg-white px-5 py-4 shadow-lg lg:hidden">
        {navLinks.map((link) => <Link key={link.href} href={link.href} onClick={() => setMobileOpen(false)} aria-current={pathname === link.href ? "page" : undefined} className={`block border-b border-slate-100 py-3 text-sm font-semibold ${pathname === link.href ? "text-accent" : "text-navy"}`}>{link.label}</Link>)}
        <Link href="/kontakt" onClick={() => setMobileOpen(false)} className="mt-4 block rounded-xl bg-accent px-5 py-3.5 text-center text-sm font-semibold text-white hover:bg-accent-dark">Kostenlos anfragen</Link>
      </nav>}
    </header>
  );
}
