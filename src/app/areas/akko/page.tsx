import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "חשמלאי בעכו",
  description:
    "משה לוי חשמל - חשמלאי ראשי והנדסאי חשמל בעכו. שירותי איתור תקלות, פחת שקופץ, שקעים ומפסקים, תאורה ועבודות חשמל לבית ולעסק.",
};

export default function AkkoPage() {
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
            שירותי חשמל בעכו
          </p>

          <h1 className="mt-3 text-4xl font-bold text-[#B58A1B] md:text-5xl">
            חשמלאי בעכו
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-700">
            משה לוי חשמל מעניק שירותי חשמל לבית ולעסק בעכו,
            עם דגש על אבחון מסודר, שירות אישי ותיאום מראש.
          </p>
        </section>

        {/* תוכן ראשי */}
        <section className="mt-12 rounded-2xl border border-[#E5D7AE] bg-white p-7 shadow-sm md:p-10">
          <h2 className="text-2xl font-bold text-gray-900">
            שירותי חשמל לתקלות, תחזוקה והתקנות
          </h2>

          <p className="mt-5 text-lg leading-8 text-gray-700">
            כשיש תקלה בחשמל, חשוב להבין קודם אם המקור נמצא במעגל,
            בשקע, במפסק, בגוף תאורה או באחד הרכיבים בלוח החשמל.
            בדיקה נכונה יכולה למנוע החלפה מיותרת של ציוד ולחסוך זמן.
          </p>

          <p className="mt-4 text-lg leading-8 text-gray-700">
            השירות בעכו כולל איתור תקלות וקצרים, טיפול בפחת שקופץ,
            החלפת שקעים ומפסקים, התקנת גופי תאורה, שעוני שבת
            ועבודות בלוחות חשמל בהתאם לצורך.
          </p>
        </section>

        {/* איך השירות מתבצע */}
        <section className="mt-10">
          <h2 className="text-center text-2xl font-bold text-gray-900">
            איך מתבצעת בדיקת תקלה?
          </h2>

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            <div className="rounded-2xl border border-[#E5D7AE] bg-white p-6 text-center shadow-sm">
              <p className="text-lg font-bold text-[#B58A1B]">
                1. זיהוי הבעיה
              </p>

              <p className="mt-3 leading-7 text-gray-600">
                בירור מה קורה בפועל ומתי התקלה מופיעה.
              </p>
            </div>

            <div className="rounded-2xl border border-[#E5D7AE] bg-white p-6 text-center shadow-sm">
              <p className="text-lg font-bold text-[#B58A1B]">
                2. בדיקה מסודרת
              </p>

              <p className="mt-3 leading-7 text-gray-600">
                בדיקת המעגל, האביזר או הרכיב החשוד בהתאם לממצאים.
              </p>
            </div>

            <div className="rounded-2xl border border-[#E5D7AE] bg-white p-6 text-center shadow-sm">
              <p className="text-lg font-bold text-[#B58A1B]">
                3. תיקון בהתאם לצורך
              </p>

              <p className="mt-3 leading-7 text-gray-600">
                הסבר על מקור התקלה וביצוע העבודה לאחר הבנת הבעיה.
              </p>
            </div>
          </div>
        </section>

        {/* מקרים נפוצים */}
        <section className="mt-10 rounded-2xl border border-[#E5D7AE] bg-white p-7 md:p-9">
          <h2 className="text-2xl font-bold text-gray-900">
            מקרים נפוצים שבהם כדאי להזמין חשמלאי
          </h2>

          <div className="mt-5 space-y-3 text-lg leading-8 text-gray-700">
            <p>• הפחת קופץ ולא ברור איזה מעגל גורם לכך.</p>
            <p>• שקע או מפסק לא עובד בצורה תקינה.</p>
            <p>• חלק מהתאורה בבית הפסיק לעבוד.</p>
            <p>• יש סימני התחממות, חריכה או ריח חריג.</p>
            <p>• נדרש חיבור או החלפה של אביזר חשמלי.</p>
          </div>

          <div className="mt-7 rounded-xl bg-[#F8F6F1] p-5">
            <p className="leading-7 text-gray-700">
              במקרה של ריח שרוף, ניצוצות או התחממות חריגה,
              מומלץ להפסיק להשתמש בנקודה החשמלית עד לבדיקה.
            </p>
          </div>
        </section>

        {/* זמינות */}
        <section className="mt-10 text-center">
          <h2 className="text-2xl font-bold text-gray-900">
            שירות חשמל בעכו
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