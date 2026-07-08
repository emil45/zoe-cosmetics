import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/ButtonLink";
import { navigation, site } from "@/lib/content";

// Distinct title so 404 hits are easy to spot and filter in GA4 (page_title).
export const metadata: Metadata = {
  title: "העמוד לא נמצא (404)",
  robots: { index: false, follow: false }
};

export default function NotFound() {
  return (
    <section className="container-page animate-fade-up pb-24 pt-20 md:pt-28">
      <div className="mb-5 flex items-center gap-3">
        <span aria-hidden className="block h-px w-6 shrink-0 bg-clay/50" />
        <p className="text-[11px] font-semibold uppercase tracking-widest text-clay">
          שגיאה 404
        </p>
      </div>
      <h1 className="max-w-[680px] text-[2.25rem] font-bold leading-tight text-ink md:text-[3rem]">
        העמוד שחיפשת לא נמצא.
      </h1>
      <p className="mt-5 max-w-2xl text-[15px] leading-[1.9] text-ink/58">
        ייתכן שהקישור שהגעת דרכו שגוי, ישן או הועתק עם תווים מיותרים בסופו.
        האתר עצמו כאן ופעיל — אפשר להמשיך לכל אחד מהעמודים למטה, או לכתוב לנו
        ונכוון אותך למקום הנכון.
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink href="/">לעמוד הבית</ButtonLink>
        <ButtonLink href={site.whatsapp} external variant="secondary">
          שאלה? כתבי לנו בוואטסאפ
        </ButtonLink>
      </div>

      <nav aria-label="עמודים ראשיים" className="mt-12">
        <p className="text-sm font-bold text-olive">אולי חיפשת אחד מהעמודים האלה:</p>
        <ul className="mt-4 flex flex-wrap gap-3">
          {navigation.map((item) => (
            <li key={item.href}>
              <Link
                className="focus-ring inline-flex rounded-full border border-ink/12 bg-white px-5 py-2.5 text-sm font-semibold text-ink/70 transition duration-150 hover:border-clay/40 hover:bg-ivory hover:text-ink"
                href={item.href}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
