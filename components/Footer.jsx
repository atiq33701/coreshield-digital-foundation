"use client";
import Link from "next/link";
import { useLang } from "../lib/lang";
import { SITE, NAV, SERVICES } from "../lib/data";
import Logo from "./Logo";
import { Icon, SocialIcon } from "./Icons";

const SOCIAL_STYLE = {
  facebook: "bg-[#1877F2]",
  instagram: "bg-[linear-gradient(45deg,#F9CE34,#EE2A7B,#6228D7)]",
  linkedin: "bg-[#0A66C2]",
  x: "bg-black",
};

export default function Footer() {
  const { t } = useLang();
  const year = new Date().getFullYear();
  return (
    <footer className="bg-surface">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1.1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-[0.95rem] leading-relaxed text-body">
            {t({ en: "Specialist flooring, coating and waterproofing contractors serving Riyadh and the Central Region — installed to spec, on schedule, warranty backed.",
                 ar: "مقاولو تشطيبات الأرضيات والطبقات العازلة والخزانات في الرياض والمنطقة الوسطى — تنفيذ حسب المواصفات، وفي الموعد، مع ضمان." })}
          </p>
          <div className="mt-5 overflow-hidden rounded-xl border border-line">
            <iframe title="CoreShield Solutions location" src={SITE.mapEmbed} className="h-40 w-full" loading="lazy" />
          </div>
          <div className="mt-5 flex items-center gap-3">
            {Object.entries(SITE.socials).map(([name, href]) => (
              <a key={name} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" aria-label={name}
                 className={`footer-social-link flex h-9 w-9 items-center justify-center rounded-full text-white ${SOCIAL_STYLE[name]}`}>
                <SocialIcon name={name} className="h-4.5 w-4.5" />
              </a>
            ))}
          </div>
        </div>
        <nav aria-label="Quick links">
          <h3 className="text-sm font-extrabold tracking-[0.18em] text-navy uppercase">{t({ en: "Quick Links", ar: "روابط سريعة" })}</h3>
          <ul className="mt-4 space-y-2.5 text-[0.95rem] font-medium text-body">
            {NAV.map((n, i) => (
              <li key={n.href}><Link href={n.href} className="transition hover:text-primary">{t(i === 1 ? { en: "About Us", ar: "من نحن" } : n.label)}</Link></li>
            ))}
          </ul>
        </nav>
        <div>
          <h3 className="text-sm font-extrabold tracking-[0.18em] text-navy uppercase">{t({ en: "Services", ar: "الخدمات" })}</h3>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-[0.95rem] font-medium text-body">
            {[0, 2, 4, 6, 1, 3, 5, 7].map((i) => (
              <li key={SERVICES[i].slug}><Link href="/services" className="transition hover:text-primary">{t(SERVICES[i].title)}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-extrabold tracking-[0.18em] text-navy uppercase">{t({ en: "Contact", ar: "تواصل" })}</h3>
          <ul className="mt-4 space-y-3.5 text-[0.95rem] font-medium text-body">
            <li className="flex gap-2.5"><Icon name="pin" className="mt-0.5 h-4.5 w-4.5 shrink-0 text-primary" /> {t(SITE.address)}</li>
            <li><a href={`tel:${SITE.phoneIntl}`} className="flex gap-2.5 transition hover:text-primary"><Icon name="phone" className="mt-0.5 h-4.5 w-4.5 shrink-0 text-primary" /> <span dir="ltr">{SITE.phone}</span></a></li>
            <li><a href={`mailto:${SITE.email}`} className="flex gap-2.5 break-all transition hover:text-primary"><Icon name="mail" className="mt-0.5 h-4.5 w-4.5 shrink-0 text-primary" /> {SITE.email}</a></li>
            <li className="flex gap-2.5"><Icon name="clock" className="mt-0.5 h-4.5 w-4.5 shrink-0 text-primary" /> {t(SITE.hours)}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-[0.83rem] text-body sm:px-6 md:flex-row">
          <p>© {year} CoreShield Solutions. {t({ en: "All rights reserved.", ar: "جميع الحقوق محفوظة." })}</p>
          <p>{t({ en: "CR & VAT registered contractor — Riyadh, Saudi Arabia", ar: "مقاول مسجل في ضريبة القيمة المضافة — الرياض، المملكة العربية السعودية" })}</p>
        </div>
      </div>
    </footer>
  );
}
