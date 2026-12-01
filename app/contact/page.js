"use client";
import { useLang } from "../../lib/lang";
import { PageBanner, Eyebrow, ContactForm, ContactInfo, Reveal } from "../../components/Sections";

export default function ContactPage() {
  const { t } = useLang();
  return (
    <>
      <PageBanner
        eyebrow={t({ en: "Contact us", ar: "تواصل معنا" })}
        title={t({ en: "Tell us what needs to hold up", ar: "أخبرنا بما يحتاج إلى تحمل" })}
        sub={t({ en: "Share your project scope, drawings or facility details and we’ll recommend the right system, scheduling and warranty setup.",
                 ar: "شاركنا نطاق المشروع أو الرسومات أو تفاصيل المنشأة وسنقترح النظام المناسب وجدول التنفيذ وضمان التنفيذ." })}
      />
      <section className="bg-surface">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-16 lg:py-24">
          <div className="max-w-xl lg:sticky lg:top-40">
            <Reveal>
              <Eyebrow>{t({ en: "Start with a site visit", ar: "ابدأ بزيارة موقع" })}</Eyebrow>
              <h2 className="section-title mt-3 text-navy">{t({ en: "We’ll assess the substrate and advise the best solution.", ar: "سنقيّم القاعدة وننصحك بالحل الأنسب." })}</h2>
              <p className="mt-3 leading-relaxed text-body">
                {t({ en: "Our team works across Saudi Arabia on commercial, industrial and residential projects. We can visit your site, review the requirement and prepare a technical recommendation.",
                     ar: "يعمل فريقنا في أنحاء المملكة العربية السعودية على المشاريع التجارية والصناعية والسكنية. يمكننا زيارة موقعك ومراجعة المتطلبات وإعداد توصية فنية." })}
              </p>
              <div className="mt-7"><ContactInfo showHours /></div>
            </Reveal>
          </div>
          <Reveal delay={120}><ContactForm /></Reveal>
        </div>
      </section>
    </>
  );
}
