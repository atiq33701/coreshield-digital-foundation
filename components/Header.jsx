"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLang } from "../lib/lang";
import { SITE, NAV, CTA } from "../lib/data";
import Logo from "./Logo";
import { Icon, WhatsAppIcon } from "./Icons";

export default function Header() {
  const { lang, setLang, t } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => { setOpen(false); }, [pathname]);
  const solid = scrolled || open;

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Top utility bar */}
      <div className="bg-navy text-white">
        <div className="mx-auto flex h-10 w-full max-w-7xl items-center justify-between gap-4 px-4 text-[0.72rem] font-medium sm:px-6">
          <div className="flex items-center gap-4">
            <a href={SITE.waLink} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 rounded-full border border-wa/70 px-2.5 py-0.5 text-white transition hover:bg-wa/15">
              <WhatsAppIcon className="h-3.5 w-3.5 text-wa" /> <span dir="ltr">{SITE.phone}</span>
            </a>
            <a href={`mailto:${SITE.email}`} className="hidden items-center gap-1.5 text-white/85 transition hover:text-white md:flex">
              <Icon name="mail" className="h-3.5 w-3.5" /> {SITE.email}
            </a>
            <span className="hidden items-center gap-1.5 text-white/85 lg:flex">
              <Icon name="clock" className="h-3.5 w-3.5" /> {t(SITE.hoursShort)}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center rounded-full bg-white/10 p-0.5" role="group" aria-label="Language">
              <button onClick={() => setLang("en")} className={`rounded-full px-2.5 py-0.5 font-bold transition ${lang === "en" ? "bg-white text-navy" : "text-white/60 hover:text-white"}`}>ENG</button>
              <button onClick={() => setLang("ar")} className={`rounded-full px-2.5 py-0.5 font-bold transition ${lang === "ar" ? "bg-white text-navy" : "text-white/60 hover:text-white"}`}>العربية</button>
            </div>
            <a href={SITE.directions} target="_blank" rel="noreferrer" className="hidden items-center gap-1.5 font-semibold tracking-wide text-white/85 uppercase transition hover:text-white sm:flex">
              <Icon name="pin" className="h-3.5 w-3.5 text-glow" /> {t(SITE.address)}
            </a>
          </div>
        </div>
      </div>
      {/* Main nav */}
      <div className={`transition-all duration-300 ${solid ? "bg-white shadow-[0_6px_24px_rgba(10,31,54,0.10)]" : "bg-transparent"}`}>
        <div className="mx-auto flex h-[4.5rem] w-full max-w-7xl items-center justify-between gap-6 px-4 sm:px-6">
          <Logo light={!solid} />
          <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} className={`text-[0.95rem] font-semibold transition hover:text-primary ${pathname === n.href ? "text-primary" : solid ? "text-ink" : "text-white"}`}>
                {t(n.label)}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            <a href={`tel:${SITE.phoneIntl}`} className={`hidden items-center gap-2 font-bold xl:flex ${solid ? "text-navy" : "text-white"}`}>
              <Icon name="phone" className="h-4.5 w-4.5 text-glow" /> <span dir="ltr">{SITE.phone}</span>
            </a>
            <Link href="/contact" className="btn-gradient hidden rounded-full px-5 py-2.5 text-sm font-bold text-white shadow-lg transition sm:block">
              {t(CTA.quote)}
            </Link>
            <button onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} className={`rounded-lg p-2 lg:hidden ${solid ? "text-navy" : "text-white"}`}>
              <Icon name={open ? "x" : "menu"} className="h-6 w-6" />
            </button>
          </div>
        </div>
        {/* Mobile menu */}
        {open && (
          <nav className="border-t border-line bg-white px-4 pt-2 pb-5 lg:hidden" aria-label="Mobile">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} className={`block rounded-lg px-3 py-3 font-semibold ${pathname === n.href ? "text-primary" : "text-ink"}`}>
                {t(n.label)}
              </Link>
            ))}
            <div className="mt-3 space-y-2 border-t border-line px-3 pt-4 text-sm text-body">
              <a href={SITE.waLink} target="_blank" rel="noreferrer" className="flex items-center gap-2.5"><WhatsAppIcon className="h-4.5 w-4.5 text-wa" /> <span dir="ltr">{SITE.phone}</span></a>
              <a href={`mailto:${SITE.email}`} className="flex items-center gap-2.5"><Icon name="mail" className="h-4.5 w-4.5 text-primary" /> {SITE.email}</a>
              <a href={SITE.directions} target="_blank" rel="noreferrer" className="flex items-center gap-2.5"><Icon name="pin" className="h-4.5 w-4.5 text-primary" /> {t(SITE.address)}</a>
            </div>
            <div className="mt-4 flex items-center gap-3 px-3">
              <Link href="/contact" className="btn-gradient flex-1 rounded-full px-5 py-3 text-center font-bold text-white">{t(CTA.quote)}</Link>
              <button onClick={() => setLang(lang === "en" ? "ar" : "en")} className="rounded-full border border-line px-4 py-3 font-bold text-navy">
                {lang === "en" ? "العربية" : "English"}
              </button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
