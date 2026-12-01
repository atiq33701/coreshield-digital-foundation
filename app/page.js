"use client";
import Link from "next/link";
import Image from "next/image";
import { useLang } from "../lib/lang";
import { GALLERY, CTA } from "../lib/data";
import { Reveal, Eyebrow, SectionHead, StatsStrip, ServicesGrid, WhyUs, ProjectsGrid, ClientsMarquee, Testimonials, Faq, ContactForm, ContactInfo } from "../components/Sections";
import { Icon } from "../components/Icons";

const TRUST = [
  { en: "Free site visit & measurement", ar: "زيارة موقع مجانية ومقاس" },
  { en: "Up to 5-year workmanship warranty", ar: "ضمان تنفيذ يصل إلى 5 سنوات" },
  { en: "Night & weekend shifts", ar: "نوبات ليلية وعطلات نهاية الأسبوع" },
];

function Hero() {
  const { t } = useLang();
  return (
    <section className="relative flex min-h-svh flex-col overflow-hidden bg-navy">
      <video className="absolute inset-0 h-full w-full object-cover" autoPlay muted loop playsInline poster="/images/hero-poster.webp">
        <source src="/hero-banner.mp4" type="video/mp4" />
      </video>
      <div className="hero-overlay absolute inset-0" />
      <div className="relative flex flex-1 items-center justify-center px-4 pt-44 pb-16 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <p className="flex items-center justify-center gap-3 text-[0.7rem] font-extrabold tracking-[0.24em] text-white uppercase sm:text-xs">
              <span className="h-px w-8 bg-white/80" />
              {t({ en: "Flooring & Waterproofing Contractors — Riyadh", ar: "مقاولو الأرضيات والعزل المائي — الرياض" })}
              <span className="h-px w-8 bg-white/80" />
            </p>
            <h1 className="hero-title mt-5 text-white drop-shadow-[0_2px_14px_rgba(0,0,0,0.35)]">
              {t({ en: "Industrial-grade floors", ar: "أرضيات" })}{" "}
              {t({ en: "and waterproofing that", ar: "وعزل مائي" })}{" "}
              <span className="bg-gradient-to-r from-white via-sky-200 to-cyan-200 bg-clip-text text-transparent">
                {t({ en: "outlast the building", ar: "يدوم أطول من المبنى" })}
              </span>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-white/90">
              {t({ en: "CoreShield Solutions installs epoxy, polished concrete, micro cement and tank lining systems for contractors, developers and facility managers across Saudi Arabia — to spec, on schedule and warranty backed.",
                   ar: "تقوم كور شيلد بتوريد أنظمة الإيبوكسي والخرسانة الملمعة والمايكرو سمنت وتبطين الخزانات للمقاولين والمطورين ومديري المرافق في أنحاء المملكة العربية السعودية — حسب المواصفات، وفي الموعد، مع ضمان." })}
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3.5">
              <Link href="/contact" className="btn-gradient rounded-full px-7 py-3.5 font-bold text-white shadow-xl transition">{t(CTA.freeQuote)}</Link>
              <Link href="/gallery" className="rounded-full border-[1.5px] border-white/80 px-7 py-3.5 font-bold text-white transition hover:bg-white hover:text-navy">{t(CTA.viewWork)}</Link>
            </div>
            <ul className="mt-8 flex flex-wrap justify-center gap-x-7 gap-y-2.5 text-sm font-semibold text-white">
              {TRUST.map((b, i) => (
                <li key={i} className="flex items-center gap-2"><Icon name="check" className="h-4.5 w-4.5 text-cyan-300" /> {t(b)}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
      <div className="relative bg-white">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6"><StatsStrip /></div>
      </div>
    </section>
  );
}

export default function Home() {
  const { t } = useLang();
  return (
    <>
      <Hero />
      {/* About teaser */}
      <section className="bg-surface">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:py-24">
          <Reveal>
            <div className="relative aspect-[3/2] overflow-hidden rounded-2xl">
              <Image src="/images/about.webp" alt={t({ en: "CoreShield Solutions team at work", ar: "CoreShield Solutions" })} fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
            </div>
          </Reveal>
          <Reveal>
            <Eyebrow>{t({ en: "About us", ar: "من نحن" })}</Eyebrow>
            <h2 className="section-title mt-3 text-navy">{t({ en: "Finishing contractors who think like engineers", ar: "مقاولو تشطيبات يفكرون كمهندسين" })}</h2>
            <p className="mt-4 leading-relaxed text-body">
              {t({ en: "CoreShield Solutions is a Riyadh-based installation specialist focused on substrate preparation, durable finish selection and project accountability from quote to handover. We work with in-house crews rather than subcontractors, running moisture testing, surface profiling and documented QA checks before any coating or lining system goes down. Over more than 14 years, we've delivered 680+ projects and covered 420,000+ square metres across warehouses, parking structures, tanks and industrial and commercial facilities across Saudi Arabia. We work around our clients' actual operating hours — nights, weekends and phased installs — so facility managers never have to shut down business to get a floor fixed. Every project is backed by a workmanship warranty of up to 5 years, with a single accountable point of contact from first site visit to final handover.",
                   ar: "كور شيلد سوليوشنز شركة تركيب متخصصة مقرها الرياض، تركز على تجهيز القاعدة واختيار التشطيبات المتينة ومسؤولية المشروع من العرض إلى التسليم. نعمل بفرق تنفيذ داخلية دون تعاقد من الباطن، مع اختبار الرطوبة وفحص الأسطح وتوثيق الجودة قبل تطبيق أي نظام طلاء أو عزل. على مدى أكثر من 14 عامًا، نفذنا أكثر من 680 مشروعًا وغطينا أكثر من 420,000 متر مربع في المستودعات ومواقف السيارات والخزانات والمنشآت الصناعية والتجارية في الرياض. نعمل ضمن ساعات تشغيل عملائنا الفعلية — ليلاً وفي عطلات نهاية الأسبوع وعلى مراحل — حتى لا يضطر مديرو المنشآت لإيقاف العمل لإصلاح الأرضيات. كل مشروع مدعوم بضمان جودة تصنيع يصل إلى 5 سنوات، وجهة اتصال واحدة مسؤولة من الزيارة الأولى وحتى التسليم النهائي." })}
            </p>
          </Reveal>
        </div>
      </section>
      {/* Services */}
      <section className="bg-white">
        <div className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:py-24">
          <SectionHead
            eyebrow={t({ en: "What we install", ar: "ما الذي نقوم بتركيبه" })}
            title={t({ en: "Specialist systems, one accountable team", ar: "أنظمة متخصصة، فريق واحد مسؤول" })}
            sub={t({ en: "Every system below is installed by our own crews — no subcontracting, no handoffs, one warranty.", ar: "يتم تنفيذ كل نظام أدناه مباشرة من قبل فريقنا — بدون مقاولين من الباطن، بدون تحويلات، وضمان واحد." })}
          />
          <div className="mt-12"><ServicesGrid /></div>
          <Reveal className="mt-10 text-center">
            <Link href="/services" className="inline-flex items-center gap-2 font-bold text-primary transition hover:gap-3 hover:text-glow">
              {t(CTA.allServices)} <Icon name="arrow" className="h-4.5 w-4.5 rtl:rotate-180" />
            </Link>
          </Reveal>
        </div>
      </section>
      {/* Why choose us */}
      <section className="bg-white">
        <div className="mx-auto w-full max-w-7xl px-4 pb-24 sm:px-6"><WhyUs /></div>
      </section>
      {/* Recent work */}
      <section className="bg-white">
        <div className="relative mx-auto w-full max-w-7xl px-4 pb-20 sm:px-6 lg:pb-24">
          <Link href="/contact" className="absolute end-4 top-1 z-10 hidden rounded-full border border-primary/50 bg-white px-4 py-2 text-sm font-bold text-primary transition hover:bg-primary hover:text-white sm:end-6 md:block">
            {t(CTA.requestSimilar)}
          </Link>
          <SectionHead
            eyebrow={t({ en: "Recent work", ar: "أحدث الأعمال" })}
            title={t({ en: "Projects delivered across Saudi Arabia", ar: "مشاريع منجزة في أنحاء المملكة" })}
            sub={t({ en: "A sample of floors, coatings and lining systems handed over in the last 18 months.", ar: "عينة من الأرضيات والأ coatings والبطانات التي تم تسليمها خلال 18 شهرًا الأخيرة." })}
          />
          <div className="mt-12"><ProjectsGrid items={GALLERY.slice(0, 6)} /></div>
        </div>
      </section>
      {/* Clients */}
      <section className="bg-white">
        <div className="mx-auto w-full max-w-7xl px-4 pb-20 sm:px-6 lg:pb-24">
          <SectionHead
            eyebrow={t({ en: "OUR CLIENTS", ar: "عملاؤنا" })}
            title=""
            sub={t({ en: "Contractors and facility teams across Saudi Arabia trust CoreShield for mission-critical floors.", ar: "المقاولون وفرق المرافق في أنحاء المملكة العربية السعودية يثقون بكور شيلد للواجهات والأرضيات الحاسمة." })}
          />
          <Reveal className="mt-10"><ClientsMarquee /></Reveal>
        </div>
      </section>
      {/* Testimonials */}
      <section className="bg-white">
        <div className="mx-auto w-full max-w-7xl px-4 pb-20 sm:px-6 lg:pb-24">
          <SectionHead
            eyebrow={t({ en: "Client feedback", ar: "آراء العملاء" })}
            title={t({ en: "What site teams say after handover", ar: "ماذا يقول فرق الموقع بعد التسليم" })}
          />
          <Reveal className="mt-12"><Testimonials /></Reveal>
        </div>
      </section>
      {/* FAQ */}
      <section className="bg-surface">
        <div className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:py-24">
          <SectionHead
            eyebrow={t({ en: "FAQ", ar: "أسئلة" })}
            title={t({ en: "Frequently asked questions", ar: "الأسئلة الشائعة" })}
            sub={t({ en: "Quick answers for projects, timelines and site requirements.", ar: "إجابات سريعة حول المشاريع والجدول الزمني ومتطلبات الموقع." })}
          />
          <div className="mt-12"><Faq /></div>
        </div>
      </section>
      {/* Contact */}
      <section className="bg-surface">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 pb-20 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:pb-24">
          <Reveal>
            <Eyebrow>{t({ en: "Start with a site visit", ar: "ابدأ بزيارة موقع" })}</Eyebrow>
            <h2 className="section-title mt-3 text-navy">{t({ en: "Tell us what needs to hold up.", ar: "اخبرنا بما يحتاج إلى تحمل" })}</h2>
            <p className="mt-3 max-w-md leading-relaxed text-body">
              {t({ en: "Share your project scope, programme or drawings and we will recommend the right system for the substrate and site conditions.", ar: "شاركنا نطاق المشروع أو الرسومات أو جدول التنفيذ وسنقترح النظام الأنسب لظروف السطح والموقع." })}
            </p>
            <div className="mt-7"><ContactInfo /></div>
          </Reveal>
          <Reveal delay={120}><ContactForm /></Reveal>
        </div>
      </section>
    </>
  );
}
