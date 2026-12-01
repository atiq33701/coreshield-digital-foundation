"use client";
import { useLang } from "../../lib/lang";
import { PageBanner, StatsStrip, WhyUs, Testimonials, SectionHead, CtaCard } from "../../components/Sections";

export default function AboutPage() {
  const { t } = useLang();
  return (
    <>
      <PageBanner
        eyebrow={t({ en: "Our approach", ar: "نهجنا" })}
        title={t({ en: "Built for demanding sites and long-life performance", ar: "مصمم للمواقع الصعبة والأداء طويل الأمد" })}
        sub={t({ en: "CoreShield Solutions is a Riyadh-based installation specialist focused on substrate preparation, durable finish selection and project accountability from quote to handover.",
                 ar: "كور شيلد سوليوشنز هي شركة تركيب متخصصة في الرياض، تركيزها على تجهيز القاعدة، اختيار التشطيبات المتينة، ومسؤولية المشروع من العرض إلى التسليم." })}
      />
      <section className="bg-white">
        <div className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:py-24"><WhyUs /></div>
      </section>
      <section className="border-y border-line bg-white">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6"><StatsStrip /></div>
      </section>
      <section className="bg-white">
        <div className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:py-24">
          <SectionHead
            eyebrow={t({ en: "Client feedback", ar: "آراء العملاء" })}
            title={t({ en: "What site teams say after handover", ar: "ماذا يقول فرق الموقع بعد التسليم" })}
          />
          <div className="mt-12"><Testimonials /></div>
        </div>
      </section>
      <section className="bg-white">
        <div className="mx-auto w-full max-w-7xl px-4 pb-20 sm:px-6 lg:pb-24">
          <CtaCard
            eyebrow={t({ en: "Ready to discuss your project?", ar: "هل أنت مستعد لمناقشة مشروعك؟" })}
            title={t({ en: "We'll recommend the right system for the substrate and the site.", ar: "سننصحك بالنظام الأنسب للقاعدة والموقع." })}
            primary={t({ en: "Book a site visit", ar: "احجز زيارة موقع" })} primaryHref="/contact"
            secondary={t({ en: "See our systems", ar: "شاهد أنظمتنا" })} secondaryHref="/services"
          />
        </div>
      </section>
    </>
  );
}
