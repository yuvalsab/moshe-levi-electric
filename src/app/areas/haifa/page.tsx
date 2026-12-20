import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "חשמלאי בחיפה",
  description:
    "משה לוי חשמל - חשמלאי ראשי והנדסאי חשמל בחיפה. שירותי איתור תקלות, פחת שקופץ, שקעים ומפסקים, תאורה ועבודות חשמל לבית ולעסק.",
};

export default function HaifaPage() {
  return (
    <main className="min-h-screen bg-[#F8F6F1] px-6 py-16 md:py-20">
      <div className="mx-auto max-w-5xl">
        {/* חזרה */}
        <div className="mb-10 text-right">
          <Link
            href="/areas"
            className="inline-flex items-center rounded-lg border border-[#D8C79A] bg-white px-4 py-2 text-sm font-medium text-[#8A6713] transition hover:bg-[#F1E8CF]"
          >
            חזרה לאזורי שירות →
          </Link>
        </div>

        {/* כותרת */}
        <section className="text-center">
          <p className="text-sm font-semibold text-[#8A6713]">
            שירותי חשמל בחיפה
          </p>

          <h1 className="mt-3 text-4xl font-bold text-[#B58A1B] md:text-5xl">
            חשמלאי בחיפה
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-700">
            משה לוי חשמל מעניק שירותי חשמל לבית ולעסק בחיפה,
            בעיקר בשעות אחר הצהריים והערב ובתיאום מראש.
          </p>
        </section>

        {/* תוכן ראשי */}
        <section className="mt-12 rounded-2xl border border-[#E5D7AE] bg-white p-7 shadow-sm md:p-10">
          <h2 className="text-2xl font-bold text-gray-900">
            טיפול בתקלות חשמל בבית ובעסק
          </h2>

          <p className="mt-5 text-lg leading-8 text-gray-700">
            תקלות חשמל יכולות להופיע בצורות שונות: פחת שקופץ,
            מפסק שמנתק מעגל, שקע שמתחמם, גוף תאורה שלא עובד
            או תקלה שלא ברור מה המקור שלה.
          </p>

          <p className="mt-4 text-lg leading-8 text-gray-700">
            השירות בחיפה כולל בדיקה מסודרת של מקור התקלה,
            איתור תקלות וקצרים, טיפול בפחת שקופץ, החלפת שקעים
            ומפסקים, התקנת גופי תאורה, שעוני שבת ועבודות בלוחות חשמל.
          </p>
        </section>

        {/* סוגי שירות */}
        <section className="mt-10">
          <h2 className="text-center text-2xl font-bold text-gray-900">
            שירותי חשמל נפוצים בחיפה
          </h2>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              "איתור תקלות וקצרים",
              "טיפול בפחת שקופץ",
              "שקעים ומפסקים",
              "התקנת גופי תאורה",
              "שעוני שבת",
              "עבודות בלוחות חשמל",
            ].map((service) => (
              <div
                key={service}
                className="rounded-2xl border border-[#E5D7AE] bg-white p-6 text-center shadow-sm"
              >
                <p className="font-semibold text-gray-800">
                  {service}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* בדיקה לפני החלפה */}
        <section className="mt-10 rounded-2xl border border-[#E5D7AE] bg-white p-7 md:p-9">
          <h2 className="text-2xl font-bold text-gray-900">
            לפני שמחליפים — קודם בודקים
          </h2>

          <p className="mt-5 text-lg leading-8 text-gray-700">
            לא כל תקלה מחייבת החלפה של רכיב. לפעמים המקור נמצא
            בחיבור רופף, במעגל אחר או באביזר שמחובר למערכת.
            לכן עדיף לבצע אבחון לפני שמחליפים חלקים שלא לצורך.
          </p>

          <div className="mt-7 rounded-xl bg-[#F8F6F1] p-5">
            <p className="leading-7 text-gray-700">
              אם יש ריח שרוף, סימני חריכה, ניצוצות או התחממות חריגה,
              מומלץ להפסיק להשתמש בנקודה החשמלית עד לבדיקה.
            </p>
          </div>
        </section>

        {/* זמינות */}
        <section className="mt-10 text-center">
          <h2 className="text-2xl font-bold text-gray-900">
            שירות בחיפה בתיאום מראש
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-gray-700">
            השירות ניתן בעיקר בשעות אחר הצהריים והערב,
            בהתאם לזמינות ולסוג העבודה.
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