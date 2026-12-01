"use client";
import { useState } from "react";
import { useLang } from "../../lib/lang";
import { GALLERY } from "../../lib/data";
import { PageBanner, ProjectsGrid, CtaCard } from "../../components/Sections";

const CATS = [
  { slug: "all", label: { en: "All", ar: "الكل" } },
  { slug: "epoxy-flooring", label: { en: "Epoxy Flooring", ar: "أرضيات الإيبوكسي" } },
  { slug: "waterproofing", label: { en: "Waterproofing", ar: "العزل المائي" } },
  { slug: "grinding", label: { en: "Grinding", ar: "الجلي والتلميع" } },
  { slug: "terrazzo", label: { en: "Terrazzo", ar: "التيرازو" } },
  { slug: "lining", label: { en: "Lining", ar: "التبطين" } },
  { slug: "micro-cement", label: { en: "Micro Cement", ar: "المايكرو سمنت" } },
];

export default function GalleryPage() {
  const { t } = useLang();
  const [cat, setCat] = useState("all");
  const items = cat === "all" ? GALLERY : GALLERY.filter((g) => g.cat === cat);
  return (
    <>
      <PageBanner
        eyebrow={t({ en: "Recent work", ar: "أعمال حديثة" })}
        title={t({ en: "Completed floors, coatings and lining projects across Saudi Arabia", ar: "أرضيات وتغطيات وتبطينات منجزة في أنحاء المملكة" })}
        sub={t({ en: "A selection of our recent site installations, showing the finish quality, detailing and workmanship we deliver on live projects.",
                 ar: "مجموعة مختارة من أحدث منشآت الموقع التي توضح جودة التشطيب والتفاصيل والمهارة التي نقدمها في المشاريع التشغيلية." })}
      />
      <section className="bg-white">
        <div className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:py-24">
          <p className="sr-only">{t({ en: "Filter by category", ar: "تصفية حسب الفئة" })}</p>
          <div className="mb-10 flex flex-wrap justify-center gap-2.5">
            {CATS.map((c) => (
              <button key={c.slug} onClick={() => setCat(c.slug)}
                className={`rounded-full px-4.5 py-2 text-sm font-bold transition ${cat === c.slug ? "btn-gradient text-white shadow" : "border border-line bg-white text-body hover:border-primary hover:text-primary"}`}>
                {t(c.label)}
              </button>
            ))}
          </div>
          {items.length > 0 ? <ProjectsGrid items={items} /> :
            <p className="py-10 text-center text-body">{t({ en: "No projects in this category yet.", ar: "لا توجد مشاريع في هذه الفئة بعد." })}</p>}
          <div className="mt-16">
            <CtaCard
              eyebrow={t({ en: "Need similar results?", ar: "هل تحتاج إلى نتائج مشابهة؟" })}
              title={t({ en: "Tell us about your project and we'll match the right finish.", ar: "أخبرنا عن مشروعك وسنطابق التشطيب المناسب." })}
              primary={t({ en: "Request similar work", ar: "طلب مشروع مشابه" })} primaryHref="/contact"
              secondary={t({ en: "View our systems", ar: "شاهد أنظمتنا" })} secondaryHref="/services"
            />
          </div>
        </div>
      </section>
    </>
  );
}
