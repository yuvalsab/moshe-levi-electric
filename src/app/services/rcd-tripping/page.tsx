import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "פחת שקופץ",
  description:
    "הפחת קופץ בבית או בעסק? משה לוי חשמל - חשמלאי ראשי והנדסאי חשמל באזור הקריות, חיפה ועכו. איתור מקור זליגת החשמל ובדיקה מסודרת של המעגלים.",
};

export default function RcdTrippingPage() {
  return (
    <main className="min-h-screen bg-[#F8F6F1] px-6 py-16 md:py-20">
      <div className="mx-auto max-w-5xl">
        {/* חזרה */}
        <div className="mb-10 text-right">
          <Link
            href="/services"
            className="inline-flex items-center rounded-lg border border-[#D8C79A] bg-white px-4 py-2 text-sm font-medium text-[#8A6713] transition hover:bg-[#F1E8CF]"
          >
            חזרה לשירותים →
          </Link>
        </div>

        {/* כותרת */}
        <section className="text-center">
          <p className="text-sm font-semibold text-[#8A6713]">
            איתור תקלות וזליגות חשמל
          </p>

          <h1 className="mt-3 text-4xl font-bold text-[#B58A1B] md:text-5xl">
            הפחת קופץ?
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-700">
            פחת שקופץ יכול להעיד על זליגת חשמל במכשיר, בשקע, בגוף תאורה,
            בכבל או באחד המעגלים בבית. במקום להרים אותו שוב ושוב,
            חשוב להבין מה גורם לניתוק.
          </p>
        </section>

        {/* מה יכול לגרום לפחת לקפוץ */}
        <section className="mt-12 rounded-2xl border border-[#E5D7AE] bg-white p-7 shadow-sm md:p-10">
          <h2 className="text-2xl font-bold text-gray-900">
            למה הפחת קופץ?
          </h2>

          <p className="mt-5 text-lg leading-8 text-gray-700">
            הסיבות יכולות להיות שונות, ולכן לא נכון להסיק מיד שהפחת עצמו תקול.
            לעיתים מקור הבעיה נמצא בכלל באחד הצרכנים או המעגלים המחוברים למערכת.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {[
              "מכשיר חשמלי עם זליגה",
              "שקע או חיבור פגום",
              "גוף תאורה או ציוד חיצוני",
              "כבל או מעגל עם פגיעה בבידוד",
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

        {/* איך מתבצעת הבדיקה */}
        <section className="mt-10">
          <h2 className="text-center text-2xl font-bold text-gray-900">
            איך מאתרים את מקור התקלה?
          </h2>

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            <div className="rounded-2xl border border-[#E5D7AE] bg-white p-6 text-center shadow-sm">
              <p className="text-lg font-bold text-[#B58A1B]">
                1. בידוד המעגלים
              </p>

              <p className="mt-3 leading-7 text-gray-600">
                בודקים אילו מעגלים או צרכנים קשורים לנפילת הפחת.
              </p>
            </div>

            <div className="rounded-2xl border border-[#E5D7AE] bg-white p-6 text-center shadow-sm">
              <p className="text-lg font-bold text-[#B58A1B]">
                2. בדיקת המעגל החשוד
              </p>

              <p className="mt-3 leading-7 text-gray-600">
                ממשיכים לבדוק את המעגל או האביזר החשוד בהתאם לממצאים.
              </p>
            </div>

            <div className="rounded-2xl border border-[#E5D7AE] bg-white p-6 text-center shadow-sm">
              <p className="text-lg font-bold text-[#B58A1B]">
                3. איתור המקור
              </p>

              <p className="mt-3 leading-7 text-gray-600">
                לאחר איתור מקור הזליגה מחליטים מה נדרש לתקן או להחליף.
              </p>
            </div>
          </div>
        </section>

        {/* מתי לא להמשיך להרים את הפחת */}
        <section className="mt-10 rounded-2xl border border-[#E5D7AE] bg-white p-7 md:p-9">
          <h2 className="text-2xl font-bold text-gray-900">
            מתי לא כדאי להמשיך להרים את הפחת?
          </h2>

          <div className="mt-5 space-y-3 text-lg leading-8 text-gray-700">
            <p>• הפחת קופץ מיד לאחר שמרימים אותו.</p>
            <p>• הפחת קופץ בכל פעם שמפעילים מכשיר מסוים.</p>
            <p>• יש ריח שרוף, סימני חריכה או התחממות חריגה.</p>
            <p>• התקלה חוזרת שוב ושוב ללא סיבה ברורה.</p>
          </div>

          <div className="mt-7 rounded-xl bg-[#F8F6F1] p-5">
            <p className="leading-7 text-gray-700">
              במקרה של סימני חריכה, ריח שרוף או חשד לזליגה,
              מומלץ להפסיק להשתמש במעגל או במכשיר החשוד עד לבדיקה.
            </p>
          </div>
        </section>

        {/* אזורי שירות */}
        <section className="mt-10 text-center">
          <h2 className="text-2xl font-bold text-gray-900">
            טיפול בפחת שקופץ באזור הקריות, חיפה ועכו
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