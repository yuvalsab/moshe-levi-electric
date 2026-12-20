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
    <main className="min-h-screen bg-[#F8F6F1] px-6 py-16 md:py-20">
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 text-right">
          <Link
            href="/services"
            className="inline-flex items-center rounded-lg border border-[#D8C79A] bg-white px-4 py-2 text-sm font-medium text-[#8A6713] transition hover:bg-[#F1E8CF]"
          >
            חזרה לשירותים →
          </Link>
        </div>

        <section className="text-center">
          <p className="text-sm font-semibold text-[#8A6713]">
            התקנה והחלפה של תאורה לבית ולעסק
          </p>

          <h1 className="mt-3 text-4xl font-bold text-[#B58A1B] md:text-5xl">
            התקנת גופי תאורה
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-700">
            התקנת גוף תאורה כוללת לא רק חיבור של הגוף החדש,
            אלא גם בדיקה של נקודת החשמל והחיבורים לפני ההתקנה.
          </p>
        </section>

        <section className="mt-12 grid items-center gap-10 rounded-2xl border border-[#E5D7AE] bg-white p-8 shadow-sm md:grid-cols-2 md:p-10">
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
            <h2 className="text-2xl font-bold text-gray-900">
              מה כוללת התקנת גוף תאורה?
            </h2>

            <p className="mt-5 text-lg leading-8 text-gray-700">
              לפני ההתקנה חשוב לוודא שנקודת החשמל תקינה,
              שאין חיבורים רופפים ושאין סימני התחממות או חריכה.
            </p>

            <p className="mt-4 text-lg leading-8 text-gray-700">
              השירות כולל פירוק גוף תאורה קיים במידת הצורך,
              התקנת הגוף החדש, חיבור לנקודת החשמל ובדיקה
              שהגוף פועל בצורה תקינה.
            </p>

            <div className="mt-7 rounded-2xl border border-[#E5D7AE] bg-[#F8F6F1] p-6">
              <p className="leading-7 text-gray-700">
                אם גוף התאורה מרצד, מתחמם בצורה חריגה, מפיל מפסק
                או שיש סימני חריכה בנקודת החיבור — מומלץ לבדוק
                את מקור התקלה לפני החלפת הגוף.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-10 rounded-2xl border border-[#E5D7AE] bg-white p-7 md:p-9">
          <h2 className="text-2xl font-bold text-gray-900">
            מתי כדאי להזמין חשמלאי לתאורה?
          </h2>

          <div className="mt-5 space-y-3 text-lg leading-8 text-gray-700">
            <p>• גוף תאורה חדש שצריך להתקין.</p>
            <p>• גוף קיים שלא נדלק או עובד לסירוגין.</p>
            <p>• תאורה שמרצדת באופן קבוע.</p>
            <p>• גוף שמתחמם בצורה חריגה.</p>
            <p>• החלפה של גוף תאורה ישן בגוף חדש.</p>
          </div>
        </section>

        <section className="mt-10 text-center">
          <h2 className="text-2xl font-bold text-gray-900">
            התקנת גופי תאורה בקריות, חיפה ועכו
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-gray-700">
            השירות ניתן בעיקר בשעות אחר הצהריים והערב,
            בתיאום מראש ובהתאם לזמינות.
          </p>

          <div className="mt-7 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="https://wa.me/972542265174"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full rounded-xl bg-green-600 px-7 py-3 text-center font-semibold text-white shadow-md transition hover:bg-green-700 sm:w-auto"
            >
              שלחו הודעה בוואטסאפ
            </a>

            <a
              href="tel:0542265174"
              className="w-full rounded-xl border border-[#B58A1B] bg-white px-7 py-3 text-center font-semibold text-[#8A6713] transition hover:bg-[#B58A1B] hover:text-white sm:w-auto"
            >
              התקשרו עכשיו
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}