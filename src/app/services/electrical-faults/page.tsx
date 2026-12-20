import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "איתור תקלות וקצרים",
  description:
    "איתור תקלות חשמל וקצרים בבית ובעסק באזור הקריות, חיפה ועכו. בדיקה מסודרת של מקור התקלה לפני תיקון או החלפת רכיבים.",
};

export default function ElectricalFaultsPage() {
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
            איתור מקור התקלה לפני שמחליפים רכיבים
          </p>

          <h1 className="mt-3 text-4xl font-bold text-[#B58A1B] md:text-5xl">
            איתור תקלות וקצרים
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-700">
            תקלה בחשמל לא תמיד מצביעה מיד על המקור שלה.
            לפעמים הבעיה נמצאת בשקע, במפסק, במכשיר, בגוף תאורה,
            בכבל או באחד המעגלים בלוח.
          </p>
        </section>

        <section className="mt-12 rounded-2xl border border-[#E5D7AE] bg-white p-7 shadow-sm md:p-10">
          <h2 className="text-2xl font-bold text-gray-900">
            איך ניגשים לאיתור תקלה?
          </h2>

          <p className="mt-5 text-lg leading-8 text-gray-700">
            המטרה היא לא לנחש ולא להחליף רכיבים ללא צורך,
            אלא לצמצם את האפשרויות ולזהות מה גורם לתקלה בפועל.
          </p>

          <p className="mt-4 text-lg leading-8 text-gray-700">
            הבדיקה מתבצעת בהתאם לסוג התקלה ולמצב בשטח,
            תוך מעבר מסודר על המעגלים, האביזרים והרכיבים הרלוונטיים.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-center text-2xl font-bold text-gray-900">
            תקלות נפוצות שניתן לבדוק
          </h2>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              "מפסק שקופץ שוב ושוב",
              "חלק מהבית ללא חשמל",
              "שקע או מפסק שלא עובד",
              "גוף תאורה שלא נדלק",
              "ריח שרוף או התחממות",
              "תקלה שחוזרת ללא סיבה ברורה",
            ].map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-[#E5D7AE] bg-white p-6 text-center shadow-sm"
              >
                <p className="font-semibold text-gray-800">{item}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-10 rounded-2xl border border-[#E5D7AE] bg-white p-7 md:p-9">
          <h2 className="text-2xl font-bold text-gray-900">
            למה חשוב לאתר את המקור לפני שמתקנים?
          </h2>

          <p className="mt-5 text-lg leading-8 text-gray-700">
            החלפה של רכיב שלא באמת גורם לתקלה לא פותרת את הבעיה.
            איתור מסודר יכול לעזור להבין אם מקור התקלה הוא אביזר תקול,
            חיבור רופף, בעיית בידוד, צרכן מסוים או תקלה במעגל עצמו.
          </p>

          <div className="mt-7 rounded-xl bg-[#F8F6F1] p-5">
            <p className="leading-7 text-gray-700">
              אם יש סימני חריכה, ריח שרוף, ניצוצות או התחממות חריגה,
              מומלץ להפסיק להשתמש באזור הבעייתי עד לבדיקה.
            </p>
          </div>
        </section>

        <section className="mt-10 text-center">
          <h2 className="text-2xl font-bold text-gray-900">
            איתור תקלות באזור הקריות, חיפה ועכו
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