import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "שקעים ומפסקים",
  description:
    "תיקון והחלפה של שקעים ומפסקים בבית ובעסק באזור הקריות, חיפה ועכו. טיפול בשקע מתחמם, שקע שרוף, מפסק תקול וחיבורים רופפים.",
};

export default function SocketsSwitchesPage() {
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
            תיקון והחלפה של אביזרי חשמל
          </p>

          <h1 className="mt-3 text-4xl font-bold text-[#B58A1B] md:text-5xl">
            שקעים ומפסקים
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-700">
            שקע שמתחמם, מפסק שלא מגיב או סימני חריכה הם תקלות
            שלא כדאי להתעלם מהן. לעיתים מדובר באביזר תקול,
            ולעיתים בחיבור רופף או בעיה בחיווט.
          </p>
        </section>

        <section className="mt-12 rounded-2xl border border-[#E5D7AE] bg-white p-7 shadow-sm md:p-10">
          <h2 className="text-2xl font-bold text-gray-900">
            תקלות נפוצות בשקעים ומפסקים
          </h2>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {[
              "שקע שמתחמם",
              "סימני חריכה",
              "מפסק שלא מגיב",
              "שקע רופף",
              "ניצוצות בזמן שימוש",
              "אביזר שלא עובד בצורה תקינה",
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
            מה בודקים לפני שמחליפים?
          </h2>

          <p className="mt-5 text-lg leading-8 text-gray-700">
            לפני החלפת שקע או מפסק כדאי לבדוק אם מקור התקלה באמת
            באביזר עצמו, או בחיבור, בחיווט או במעגל שמזין אותו.
          </p>

          <p className="mt-4 text-lg leading-8 text-gray-700">
            השירות כולל בדיקת האביזר, החיבורים והמצב בשטח,
            ולאחר מכן החלפה או תיקון בהתאם לצורך.
          </p>
        </section>

        <section className="mt-10 rounded-2xl border border-[#E5D7AE] bg-white p-7 md:p-9">
          <h2 className="text-2xl font-bold text-gray-900">
            מתי חשוב להפסיק להשתמש בשקע או במפסק?
          </h2>

          <div className="mt-5 space-y-3 text-lg leading-8 text-gray-700">
            <p>• כאשר יש ריח שרוף.</p>
            <p>• כאשר השקע מתחמם בצורה חריגה.</p>
            <p>• כאשר מופיעים ניצוצות.</p>
            <p>• כאשר יש סימני חריכה או השחרה.</p>
            <p>• כאשר האביזר רופף או לא יושב בצורה יציבה.</p>
          </div>

          <div className="mt-7 rounded-xl bg-[#F8F6F1] p-5">
            <p className="leading-7 text-gray-700">
              במקרים כאלה מומלץ להפסיק להשתמש בנקודה החשמלית
              עד לבדיקה מקצועית.
            </p>
          </div>
        </section>

        <section className="mt-10 text-center">
          <h2 className="text-2xl font-bold text-gray-900">
            תיקון שקעים ומפסקים באזור הקריות, חיפה ועכו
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