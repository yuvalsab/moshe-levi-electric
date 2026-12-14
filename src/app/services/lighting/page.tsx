import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "התקנת גופי תאורה",
  description:
    "התקנת והחלפת גופי תאורה לבית ולעסק באזור הקריות, חיפה ועכו. החלפת גוף תאורה קיים, חיבור גוף חדש ובדיקת נקודת החשמל.",
};

export default function LightingPage() {
  return (
    <main className="min-h-screen bg-[#F8F6F1] px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 text-right">
          <Link
            href="/services"
            className="inline-flex items-center rounded-lg border border-[#D8C79A] bg-white px-4 py-2 text-sm font-medium text-[#8A6713] transition hover:bg-[#F1E8CF]"
          >
            חזרה לשירותים →
          </Link>
        </div>

        <div className="text-center">
          <h1 className="text-4xl font-bold text-[#B58A1B] md:text-5xl">
            התקנת גופי תאורה
          </h1>

          <p className="mt-4 text-lg text-gray-600">
            התקנה והחלפה של גופי תאורה לבית ולעסק
          </p>
        </div>

        <div className="mt-12 grid items-center gap-10 rounded-2xl border border-[#E5D7AE] bg-white p-8 shadow-sm md:grid-cols-2 md:p-10">
          {/* תמונה */}
          <div className="relative overflow-hidden rounded-2xl">
            <Image
              src="/lighting-work.jpg.jpeg"
              alt="משה לוי מתקין גוף תאורה"
              width={900}
              height={1200}
              className="h-[380px] w-full object-cover md:h-[430px]"
            />
          </div>

          {/* טקסט */}
          <div>
            <p className="text-lg leading-8 text-gray-700">
              התקנת גוף תאורה היא לא רק חיבור של גוף חדש לתקרה.
              לפני ההתקנה חשוב לוודא שנקודת החשמל תקינה ושאין חיבורים
              רופפים או סימני התחממות.
            </p>

            <p className="mt-5 text-lg leading-8 text-gray-700">
              השירות כולל פירוק גוף תאורה קיים במידת הצורך,
              התקנת גוף חדש, חיבור לנקודת החשמל ובדיקה שהגוף פועל
              בצורה תקינה.
            </p>

            <div className="mt-7 rounded-2xl border border-[#E5D7AE] bg-[#F8F6F1] p-6">
              <p className="leading-7 text-gray-700">
                אם גוף התאורה מרצד, מתחמם בצורה חריגה, מפיל מפסק
                או שיש סימני חריכה בנקודת החיבור — מומלץ לבדוק את
                התקלה לפני החלפת הגוף.
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href="https://wa.me/972542265174"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-green-600 px-7 py-3 text-center font-semibold text-white transition hover:bg-green-700"
              >
                שלחו הודעה בוואטסאפ
              </a>

              <a
                href="tel:0542265174"
                className="rounded-xl border border-[#B58A1B] bg-white px-7 py-3 text-center font-semibold text-[#8A6713] transition hover:bg-[#B58A1B] hover:text-white"
              >
                התקשרו עכשיו
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}