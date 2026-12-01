"use client";
import Link from "next/link";
import { useLang } from "../../lib/lang";
import { PageBanner, ServicesGrid, Reveal } from "../../components/Sections";

const STEPS = [
  { n: "01", title: { en: "Pre-job assessment", ar: "تقييم قبل العمل" },
    text: { en: "Moisture, substrate strength and operational constraints are checked before specification.", ar: "يتم فحص الرطوبة وقوة القاعدة والقيود التشغيلية قبل تحديد المواصفات." } },
  { n: "02", title: { en: "Execution by our crews", ar: "تنفيذ على يد فريقنا" },
    text: { en: "We manage surface prep, installation, protection and final quality checks without third-party handoff.", ar: "نقوم بإدارة تجهيز السطح والتنفيذ والحماية وفحوصات الجودة النهائية دون أي انتقال لطرف ثالث." } },
  { n: "03", title: { en: "Handover with records", ar: "تسليم مع سجلات" },
    text: { en: "Thickness, adhesion and finish checks are documented before the project is signed off.", ar: "يتم توثيق السماكة والالتصاق ومتابعة التشطيب قبل توقيع المشروع." } },
];

export default function ServicesPage() {
  const { t } = useLang();
  return (
    <>
      <PageBanner
        eyebrow={t({ en: "Specialist systems", ar: "أنظمة متخصصة" })}
        title={t({ en: "Specialist installation systems for industrial, commercial and residential spaces", ar: "أنظمة تركيب متخصصة للمساحات الصناعية والتجارية والسكنية" })}
        sub={t({ en: "From resin floors and polished concrete to waterproofing and tank lining, every system is installed by our internal crews to match the substrate and service life required.",
                 ar: "من أرضيات الراتنج والخرسانة الملمعة إلى العزل المائي وتبطين الخزانات، تنفذ كل الأنظمة من خلال فريقنا الداخلي لتتناسب مع القاعدة ومتطلبات العمر الافتراضي." })}
      />
      <section className="bg-white">
        <div className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:py-24">
          <ServicesGrid detailed />
          <div className="mt-16 grid gap-6 lg:grid-cols-3">
            {STEPS.map((s, i) => (
              <Reveal key={s.n} delay={i * 90}>
                <div className="h-full rounded-2xl border border-line bg-surface p-7">
                  <p className="text-4xl font-extrabold text-primary/25">{s.n}</p>
                  <h3 className="mt-3 font-bold text-navy">{t(s.title)}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-body">{t(s.text)}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-12 flex flex-wrap justify-center gap-3.5">
            <Link href="/contact" className="btn-gradient rounded-full px-7 py-3.5 font-bold text-white shadow-lg transition">{t({ en: "Request a quote", ar: "اطلب عرض سعر" })}</Link>
            <Link href="/gallery" className="rounded-full border-[1.5px] border-navy/30 px-7 py-3.5 font-bold text-navy transition hover:border-primary hover:text-primary">{t({ en: "View completed work", ar: "شاهد الأعمال المنجزة" })}</Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
