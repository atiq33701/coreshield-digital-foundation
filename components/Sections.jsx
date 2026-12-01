"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useLang, num } from "../lib/lang";
import { SITE, SERVICES, WHY, GALLERY, CLIENTS, TESTIMONIALS, FAQS, STATS, CTA } from "../lib/data";
import { Icon, Star, WhatsAppIcon } from "./Icons";

/* ---------- helpers ---------- */
export function Reveal({ children, className = "", delay = 0 }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add("in"); ob.disconnect(); } }, { threshold: 0.12 });
    ob.observe(el); return () => ob.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}
export function Eyebrow({ children, light = false }) {
  return (
    <p className={`flex items-center gap-2.5 text-xs font-extrabold tracking-[0.22em] uppercase ${light ? "text-sky-200" : "text-primary"}`}>
      <span className={`h-px w-8 ${light ? "bg-sky-200/80" : "bg-primary"}`} /> {children}
    </p>
  );
}
export function SectionHead({ eyebrow, title, sub, center = true }) {
  return (
    <Reveal className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <div className={center ? "flex justify-center" : ""}><Eyebrow>{eyebrow}</Eyebrow></div>
      <h2 className="section-title mt-3 text-navy">{title}</h2>
      {sub && <p className="mt-3 leading-relaxed text-body">{sub}</p>}
    </Reveal>
  );
}

/* ---------- stats counters ---------- */
function Counter({ value, suffix }) {
  const { lang } = useLang();
  const ref = useRef(null);
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    let raf;
    const ob = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return; ob.disconnect();
      const start = performance.now(), dur = 1600;
      const tick = (now) => {
        const p = Math.min(1, (now - start) / dur);
        setDisplay(Math.round(value * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.3 });
    ob.observe(el); return () => { ob.disconnect(); cancelAnimationFrame(raf); };
  }, [value]);
  return <span ref={ref}>{num(lang, display)}{lang === "ar" && suffix === " m²" ? " م²" : suffix}</span>;
}
export function StatsStrip() {
  const { t } = useLang();
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4">
      {STATS.map((s, i) => (
        <div key={i} className={`px-4 py-7 text-center ${i > 0 ? "border-line max-lg:odd:border-s lg:border-s" : ""}`}>
          <p className="text-3xl font-extrabold text-primary sm:text-4xl"><Counter value={s.value} suffix={s.suffix} /></p>
          <p className="mt-1.5 text-[0.7rem] font-bold tracking-[0.16em] text-body uppercase">{t(s.label)}</p>
        </div>
      ))}
    </div>
  );
}

/* ---------- services ---------- */
export function ServicesGrid({ detailed = false }) {
  const { t } = useLang();
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {SERVICES.map((s, i) => (
        <Reveal key={s.slug} delay={(i % 4) * 80}>
          <article className="group h-full overflow-hidden rounded-2xl border border-line bg-white transition duration-300 hover:-translate-y-1 hover:border-primary/60 hover:shadow-[0_18px_40px_rgba(10,31,54,0.12)]">
            <div className="relative h-44 overflow-hidden">
              <Image src={s.img} alt={t(s.title)} fill sizes="(max-width:768px) 100vw, 25vw" className="object-cover transition duration-500 group-hover:scale-105" />
              <span className="absolute start-3 top-3 rounded-full bg-white px-2.5 py-1 text-xs font-extrabold text-primary shadow">{s.n}</span>
            </div>
            <div className="p-5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-card text-primary"><Icon name={s.icon} className="h-5 w-5" /></span>
              <h3 className="mt-3.5 font-bold text-navy">{t(s.title)}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-body">{t(s.short)}</p>
              {detailed && (
                <>
                  <p className="mt-3 text-sm leading-relaxed text-body">{t(s.desc)}</p>
                  <p className="mt-4 text-xs font-extrabold tracking-[0.14em] text-navy uppercase">{t({ en: "Where it's used", ar: "أين يُستخدم" })}</p>
                  <ul className="mt-2 space-y-1.5">
                    {s.uses.map((u, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm text-body"><Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-glow" /> {t(u)}</li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  );
}

/* ---------- why choose us ---------- */
export function WhyUs() {
  const { t } = useLang();
  return (
    <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <Reveal>
        <div className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image src="/images/why-us.webp" alt={t({ en: "CoreShield installation crew preparing a concrete slab on a Riyadh job site", ar: "فريق كور شيلد يعمل في موقع بالرياض" })} fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
          </div>
          <div className="absolute -bottom-6 start-6 rounded-2xl bg-navy px-6 py-4 text-white shadow-xl">
            <p className="text-3xl font-extrabold text-glow">14+</p>
            <p className="mt-0.5 max-w-[13rem] text-[0.7rem] font-bold tracking-[0.14em] uppercase">{t({ en: "Years delivering projects across Saudi Arabia", ar: "سنوات من المشاريع في أنحاء المملكة" })}</p>
          </div>
        </div>
      </Reveal>
      <div className="pt-4 lg:pt-0">
        <Reveal>
          <Eyebrow>{t({ en: "Why choose us", ar: "لماذا نحن" })}</Eyebrow>
          <h2 className="section-title mt-3 text-navy">{t({ en: "Contractors call us when the finish has to hold up", ar: "المقاولون يلجأون إلينا عندما يجب أن يثبت التشطيب" })}</h2>
        </Reveal>
        <div className="mt-8 grid gap-7 sm:grid-cols-2">
          {WHY.map((w, i) => (
            <Reveal key={i} delay={i * 80}>
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-card text-primary"><Icon name={w.icon} className="h-5.5 w-5.5" /></span>
              <h3 className="mt-3 font-bold text-navy">{t(w.title)}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-body">{t(w.text)}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- projects / gallery ---------- */
export function Lightbox({ item, onClose }) {
  const { t } = useLang();
  useEffect(() => {
    const fn = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", fn); return () => window.removeEventListener("keydown", fn);
  }, [onClose]);
  if (!item) return null;
  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-navy/95 p-4" role="dialog" aria-modal="true" onClick={onClose}>
      <button onClick={onClose} aria-label="Close image" className="absolute end-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/25">
        <Icon name="x" className="h-5 w-5" />
      </button>
      <figure className="max-h-[88vh] max-w-4xl" onClick={(e) => e.stopPropagation()}>
        <div className="relative max-h-[76vh] w-full overflow-hidden rounded-xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={item.img} alt={t(item.alt)} className="max-h-[76vh] w-full object-contain" />
        </div>
        <figcaption className="mt-3 text-center font-semibold text-white">{t(item.loc)}</figcaption>
      </figure>
    </div>
  );
}
export function ProjectsGrid({ items }) {
  const { t } = useLang();
  const [active, setActive] = useState(null);
  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((g, i) => (
          <Reveal key={i} delay={(i % 3) * 80}>
            <button onClick={() => setActive(g)} aria-label={`Open larger view of ${t(g.alt)}`} className="group block w-full overflow-hidden rounded-2xl border border-line bg-white text-start shadow-sm transition hover:shadow-[0_18px_40px_rgba(10,31,54,0.14)]">
              <span className="relative block aspect-[4/3] overflow-hidden">
                <Image src={g.img} alt={t(g.alt)} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover transition duration-500 group-hover:scale-105" />
              </span>
              <span className="flex items-center gap-2 px-5 py-4 font-semibold text-navy">
                <Icon name="pin" className="h-4.5 w-4.5 shrink-0 text-primary" /> {t(g.loc)}
              </span>
            </button>
          </Reveal>
        ))}
      </div>
      <Lightbox item={active} onClose={() => setActive(null)} />
    </>
  );
}

/* ---------- clients marquee ---------- */
export function ClientsMarquee() {
  const doubled = [...CLIENTS, ...CLIENTS];
  return (
    <div className="clients-marquee overflow-hidden" dir="ltr">
      <div className="clients-track flex w-max items-center gap-14 pe-14">
        {doubled.map((c, i) => (
          <span key={i} className="relative flex h-14 w-36 shrink-0 items-center justify-center">
            <Image src={c.img} alt={c.name} fill sizes="144px" className="object-contain opacity-60 grayscale transition hover:opacity-100 hover:grayscale-0" />
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------- testimonials ---------- */
export function Testimonials() {
  const { lang, t } = useLang();
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = TESTIMONIALS.length;
  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setIdx((v) => (v + 1) % total), 5000);
    return () => clearInterval(id);
  }, [paused, total]);
  const perView = 3;
  const shift = lang === "ar" ? idx * (100 / perView) : -idx * (100 / perView);
  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="overflow-hidden">
        <div className="flex transition-transform duration-500 ease-out" style={{ transform: `translateX(${shift}%)` }}>
          {TESTIMONIALS.map((tm, i) => (
            <div key={i} className="w-full shrink-0 px-2 sm:w-1/2 lg:w-1/3">
              <figure className="flex h-full flex-col rounded-2xl bg-card p-6">
                <span className="text-5xl font-extrabold leading-[0.6] text-primary/30" aria-hidden="true">&ldquo;</span>
                <span className="mt-3 flex gap-1" role="img" aria-label="5 out of 5 stars">{[0,1,2,3,4].map((s) => <Star key={s} />)}</span>
                <blockquote className="mt-3 flex-1 leading-relaxed text-ink">{t(tm.quote)}</blockquote>
                <figcaption className="mt-5 flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary font-bold text-white">{tm.initials}</span>
                  <span>
                    <span className="block font-bold text-navy">{t(tm.name)}</span>
                    <span className="block text-sm text-body">{t(tm.role)}</span>
                  </span>
                </figcaption>
              </figure>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-7 flex items-center justify-center gap-4">
        <button onClick={() => setIdx((idx - 1 + total) % total)} aria-label={t({ en: "Previous testimonial", ar: "التقييم السابق" })} className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-navy transition hover:border-primary hover:text-primary">
          <Icon name={lang === "ar" ? "chevR" : "chevL"} className="h-5 w-5" />
        </button>
        <div className="flex gap-2">
          {TESTIMONIALS.map((_, i) => (
            <button key={i} onClick={() => setIdx(i)} aria-label={`${t({ en: "Go to testimonial", ar: "الانتقال إلى التقييم" })} ${i + 1}`} className={`h-2.5 rounded-full transition-all ${i === idx ? "w-7 bg-primary" : "w-2.5 bg-line hover:bg-primary/50"}`} />
          ))}
        </div>
        <button onClick={() => setIdx((idx + 1) % total)} aria-label={t({ en: "Next testimonial", ar: "التقييم التالي" })} className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-navy transition hover:border-primary hover:text-primary">
          <Icon name={lang === "ar" ? "chevL" : "chevR"} className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}

/* ---------- FAQ ---------- */
export function Faq() {
  const { t } = useLang();
  const [open, setOpen] = useState({});
  return (
    <div className="grid items-start gap-5 lg:grid-cols-2">
      {FAQS.map((f, i) => {
        const isOpen = !!open[i];
        return (
          <Reveal key={i} delay={(i % 2) * 80}>
            <div className="rounded-2xl border border-line bg-white">
              <button onClick={() => setOpen({ ...open, [i]: !isOpen })} aria-expanded={isOpen} className="flex w-full items-center justify-between gap-4 px-6 py-5 text-start">
                <span className="font-bold text-navy">{t(f.q)}</span>
                <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-card text-xl font-bold text-primary transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}>+</span>
              </button>
              <div className={`faq-answer ${isOpen ? "open" : ""}`}>
                <div><p className="px-6 pb-6 leading-relaxed text-body">{t(f.a)}</p></div>
              </div>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}

/* ---------- contact form ---------- */
const FORM = {
  name: { label: { en: "Full name", ar: "الاسم الكامل" }, ph: { en: "Your name", ar: "اسمك" } },
  phone: { label: { en: "Phone number", ar: "رقم الهاتف" }, ph: { en: "05X XXX XXXX", ar: "05X XXX XXXX" } },
  email: { label: { en: "Email address", ar: "البريد الإلكتروني" }, ph: { en: "you@company.com", ar: "you@company.com" } },
  service: { label: { en: "Service needed", ar: "الخدمة المطلوبة" }, ph: { en: "Select a service", ar: "اختر خدمة" } },
  message: { label: { en: "Project details", ar: "تفاصيل المشروع" }, ph: { en: "Area in m², location, floor condition, and target date", ar: "المساحة بالمتر المربع، الموقع، حالة الأرضية، الموعد المستهدف" } },
};
const SERVICE_OPTIONS = [
  { en: "Epoxy flooring", ar: "أرضيات إيبوكسي" }, { en: "Waterproofing", ar: "العزل المائي" },
  { en: "Polished concrete", ar: "خرسانة لامعة" }, { en: "Tank lining", ar: "تبطين الخزانات" }, { en: "Other", ar: "أخرى" },
];
export function ContactForm() {
  const { t } = useLang();
  const [sent, setSent] = useState(false);
  const [error, setError] = useState(false);
  const inputCls = "w-full rounded-xl border border-line bg-white px-4 py-3 text-[0.95rem] text-ink placeholder:text-body/60 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25";
  if (sent) {
    return (
      <div className="rounded-2xl bg-white p-8 text-center shadow-[0_18px_40px_rgba(10,31,54,0.10)] sm:p-10">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-card text-primary"><Icon name="check" className="h-7 w-7" /></span>
        <p className="mt-4 text-xs font-extrabold tracking-[0.2em] text-primary uppercase">{t({ en: "Request received", ar: "تم استلام الطلب" })}</p>
        <h3 className="mt-2 text-xl font-bold text-navy">{t({ en: "Thank you for contacting us.", ar: "شكرًا لتواصلك معنا." })}</h3>
        <p className="mx-auto mt-2 max-w-md leading-relaxed text-body">{t({ en: "We will review your project details and get back to you within one working day.", ar: "سنراجع تفاصيل مشروعك ونعيد التواصل خلال يوم عمل واحد." })}</p>
        <button onClick={() => setSent(false)} className="btn-gradient mt-6 rounded-full px-6 py-3 font-bold text-white">{t({ en: "Send another request", ar: "إرسال طلب آخر" })}</button>
      </div>
    );
  }
  return (
    <form className="rounded-2xl bg-white p-6 shadow-[0_18px_40px_rgba(10,31,54,0.10)] sm:p-8" onSubmit={(e) => {
      e.preventDefault();
      const fd = new FormData(e.currentTarget);
      if (!fd.get("name") || !fd.get("phone") || !fd.get("email") || !fd.get("message")) { setError(true); return; }
      setError(false); setSent(true);
    }}>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-sm font-bold text-navy">{t(FORM.name.label)} *</span>
          <input name="name" required placeholder={t(FORM.name.ph)} className={inputCls} />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-bold text-navy">{t(FORM.phone.label)} *</span>
          <input name="phone" type="tel" required placeholder={t(FORM.phone.ph)} className={inputCls} />
        </label>
      </div>
      <label className="mt-4 block">
        <span className="mb-1.5 block text-sm font-bold text-navy">{t(FORM.email.label)} *</span>
        <input name="email" type="email" required placeholder={t(FORM.email.ph)} className={inputCls} />
      </label>
      <label className="mt-4 block">
        <span className="mb-1.5 block text-sm font-bold text-navy">{t(FORM.service.label)}</span>
        <select name="service" className={inputCls} defaultValue="">
          <option value="" disabled>{t(FORM.service.ph)}</option>
          {SERVICE_OPTIONS.map((o, i) => <option key={i} value={o.en}>{t(o)}</option>)}
        </select>
      </label>
      <label className="mt-4 block">
        <span className="mb-1.5 block text-sm font-bold text-navy">{t(FORM.message.label)} *</span>
        <textarea name="message" required rows={4} placeholder={t(FORM.message.ph)} className={inputCls} />
      </label>
      {error && <p className="mt-3 text-sm font-semibold text-red-600">{t({ en: "Please fill in the required fields.", ar: "يرجى تعبئة الحقول المطلوبة." })}</p>}
      <button type="submit" className="mt-6 w-full rounded-full bg-navy px-6 py-3.5 font-bold text-white transition hover:bg-primary sm:w-auto sm:px-10">
        {t({ en: "Send Request", ar: "إرسال الطلب" })}
      </button>
    </form>
  );
}

/* ---------- contact info rows ---------- */
export function ContactInfo({ showHours = false }) {
  const { t } = useLang();
  const rows = [
    { icon: "phone", label: { en: "Phone", ar: "الهاتف" }, value: <span dir="ltr">{SITE.phone}</span>, href: `tel:${SITE.phoneIntl}` },
    { icon: "mail", label: { en: "Email", ar: "البريد الإلكتروني" }, value: SITE.email, href: `mailto:${SITE.email}` },
    { icon: "pin", label: { en: "Address", ar: "العنوان" }, value: t(SITE.address), href: SITE.directions },
  ];
  if (showHours) rows.push({ icon: "clock", label: { en: "Working hours", ar: "أوقات العمل" }, value: t(SITE.hours) });
  return (
    <ul className="space-y-4">
      {rows.map((r, i) => {
        const inner = (
          <>
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-card text-primary"><Icon name={r.icon} className="h-5 w-5" /></span>
            <span>
              <span className="block text-xs font-extrabold tracking-[0.14em] text-body uppercase">{t(r.label)}</span>
              <span className="mt-0.5 block font-bold break-all text-navy">{r.value}</span>
            </span>
          </>
        );
        return (
          <li key={i}>
            {r.href ? <a href={r.href} target={r.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="flex items-center gap-3.5">{inner}</a>
                      : <span className="flex items-center gap-3.5">{inner}</span>}
          </li>
        );
      })}
    </ul>
  );
}

/* ---------- page banner & CTA card ---------- */
export function PageBanner({ eyebrow, title, sub }) {
  return (
    <section className="relative overflow-hidden bg-navy">
      <Image src="/images/hero-poster.webp" alt="" fill priority sizes="100vw" className="object-cover opacity-40" />
      <div className="hero-overlay absolute inset-0" />
      <div className="relative mx-auto w-full max-w-7xl px-4 pt-44 pb-20 text-center sm:px-6 lg:pt-52">
        <div className="flex justify-center"><Eyebrow light>{eyebrow}</Eyebrow></div>
        <h1 className="mx-auto mt-4 max-w-3xl text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-[2.75rem]">{title}</h1>
        {sub && <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-white/85">{sub}</p>}
      </div>
    </section>
  );
}
export function CtaCard({ eyebrow, title, primary, primaryHref, secondary, secondaryHref }) {
  return (
    <Reveal>
      <div className="relative overflow-hidden rounded-3xl bg-navy px-6 py-12 text-center sm:px-12">
        <div className="btn-gradient absolute inset-x-0 top-0 h-1.5" />
        <p className="text-xs font-extrabold tracking-[0.22em] text-sky-200 uppercase">{eyebrow}</p>
        <h2 className="mx-auto mt-3 max-w-2xl text-2xl font-bold text-white sm:text-3xl">{title}</h2>
        <div className="mt-7 flex flex-wrap justify-center gap-3.5">
          <Link href={primaryHref} className="btn-gradient rounded-full px-7 py-3 font-bold text-white shadow-lg transition">{primary}</Link>
          <Link href={secondaryHref} className="rounded-full border-[1.5px] border-white/70 px-7 py-3 font-bold text-white transition hover:bg-white hover:text-navy">{secondary}</Link>
        </div>
      </div>
    </Reveal>
  );
}

/* ---------- floating buttons ---------- */
export function FloatingButtons() {
  const { t } = useLang();
  return (
    <div className="fixed end-5 bottom-5 z-50 flex items-center gap-3 sm:end-6 sm:bottom-6">
      <a href={SITE.waLink} target="_blank" rel="noreferrer" aria-label={t({ en: "Message CoreShield Solutions on WhatsApp", ar: "تواصل عبر واتساب" })} title={t({ en: "Call us", ar: "اتصل بنا" })}
         className="contact-attention flex items-center gap-2 rounded-full bg-navy px-5 py-3 font-bold text-white shadow-[0_10px_30px_rgba(10,31,54,0.35)] transition hover:bg-primary">
        <Icon name="phone" className="h-4.5 w-4.5" /> {t(CTA.call)}
      </a>
      <a href={SITE.waLink} target="_blank" rel="noreferrer" aria-label={t({ en: "Message CoreShield Solutions on WhatsApp", ar: "تواصل عبر واتساب" })} title="WhatsApp"
         className="contact-attention contact-attention-delayed flex items-center gap-2 rounded-full bg-wa px-5 py-3 font-bold text-white shadow-[0_10px_30px_rgba(37,211,102,0.4)] transition hover:brightness-105">
        <WhatsAppIcon className="h-4.5 w-4.5" /> {t(CTA.whatsapp)}
      </a>
    </div>
  );
}
