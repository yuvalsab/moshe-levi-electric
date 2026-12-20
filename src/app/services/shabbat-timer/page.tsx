import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "שעוני שבת",
  description:
    "התקנה והחלפה של שעוני שבת לבית ולעסק באזור הקריות, חיפה ועכו. חיבור למעגלים קיימים ובדיקת פעולה תקינה.",
};

export default function ShabbatTimerPage() {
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
            התקנה והחלפה של שעוני שבת
          </p>

          <h1 className="mt-3 text-4xl font-bold text-[#B58A1B] md:text-5xl">
            שעוני שבת
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-700">
            שעון שבת מאפשר להפעיל ולכבות מעגלים חשמליים בזמנים קבועים מראש,
            בהתאם לצורך ולמערכת החשמל הקיימת.
          </p>
        </section>

        <section className="mt-12 rounded-2xl border border-[#E5D7AE] bg-white p-7 shadow-sm md:p-10">
          <h2 className="text-2xl font-bold text-gray-900">
            לאילו שימושים מתקינים שעון שבת?
          </h2>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {[
              "תאורה",
              "דוד חשמל",
              "מעגלים קבועים בבית",
              "מערכות הפעלה לפי שעות",
            ].map((item) => (
              <div
                key={item}
                className="rounded-xl border border-[#E5D7AE] bg-[#F8F6F1] p-5 text-center"
              >
                <p className="font-semibold text-gray-800">{item}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-10 rounded-2xl border border-[#E5D7AE] bg-white p-7 md:p-9">
          <h2 className="text-2xl font-bold text-gray-900">
            מה כוללת ההתקנה?
          </h2>

          <p className="mt-5 text-lg leading-8 text-gray-700">
            ההתקנה כוללת בדיקה של החיבור הקיים, התאמת השעון למעגל הרלוונטי,
            חיבור תקין ובדיקת זמני ההפעלה והכיבוי.
          </p>

          <p className="mt-4 text-lg leading-8 text-gray-700">
            אם קיים כבר שעון שבת שאינו עובד כראוי, ניתן לבדוק האם מקור התקלה
            הוא בשעון עצמו, בחיבור או במעגל שמופעל דרכו.
          </p>
        </section>

        <section className="mt-10 rounded-2xl border border-[#E5D7AE] bg-white p-7 md:p-9">
          <h2 className="text-2xl font-bold text-gray-900">
            סימנים לתקלה בשעון שבת
          </h2>

          <div className="mt-5 space-y-3 text-lg leading-8 text-gray-700">
            <p>• המעגל לא נדלק או לא נכבה בזמן שנקבע.</p>
            <p>• השעון נשאר במצב קבוע.</p>
            <p>• השעון מפסיק לפעול לסירוגין.</p>
            <p>• קיימת התחממות חריגה באזור השעון.</p>
          </div>

          <div className="mt-7 rounded-xl bg-[#F8F6F1] p-5">
            <p className="leading-7 text-gray-700">
              אם קיימת התחממות חריגה, ריח שרוף או סימני חריכה,
              מומלץ להפסיק להשתמש במעגל עד לבדיקה.
            </p>
          </div>
        </section>

        <section className="mt-10 text-center">
          <h2 className="text-2xl font-bold text-gray-900">
            התקנת שעוני שבת באזור הקריות, חיפה ועכו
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