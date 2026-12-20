import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "חשמלאי בקריות",
  description:
    "משה לוי חשמל - חשמלאי ראשי והנדסאי חשמל בקריות. שירות בקריית אתא, קריית ביאליק, קריית מוצקין וקריית ים. איתור תקלות, פחת שקופץ, שקעים, תאורה ועבודות חשמל לבית ולעסק.",
};

export default function KrayotPage() {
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
            שירותי חשמל באזור הקריות
          </p>

          <h1 className="mt-3 text-4xl font-bold text-[#B58A1B] md:text-5xl">
            חשמלאי בקריות
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-700">
            משה לוי חשמל מעניק שירותי חשמל לבית ולעסק באזור הקריות,
         עם שירות בקריית אתא,קריית חיים, קריית שמואל, קריית ביאליק, קריית מוצקיןוקריית ים.
          </p>
        </section>

        {/* תוכן ראשי */}
        <section className="mt-12 rounded-2xl border border-[#E5D7AE] bg-white p-7 shadow-sm md:p-10">
          <h2 className="text-2xl font-bold text-gray-900">
            שירות חשמל קרוב וזמין באזור הקריות
          </h2>

          <p className="mt-5 text-lg leading-8 text-gray-700">
            כשמתרחשת תקלה בבית, לא תמיד ברור אם הבעיה נמצאת בשקע,
            במפסק, בפחת, בגוף התאורה או במעגל עצמו. לכן המטרה היא קודם
            לבדוק את מקור התקלה בצורה מסודרת ורק לאחר מכן להחליט מה
            נדרש לתקן או להחליף.
          </p>

          <p className="mt-4 text-lg leading-8 text-gray-700">
            השירות באזור הקריות כולל בין היתר איתור תקלות וקצרים,
            טיפול בפחת שקופץ, החלפת שקעים ומפסקים, התקנת גופי תאורה,
            שעוני שבת ועבודות בלוחות חשמל בהתאם לצורך.
          </p>
        </section>

        {/* אזורים */}
        <section className="mt-8">
          <h2 className="text-center text-2xl font-bold text-gray-900">
            איפה ניתן לקבל שירות בקריות?
          </h2>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              "קריית אתא",
              "קריית ביאליק",
              "קריית מוצקין",
              "קריית ים",
              "קריית חיים",
              "קריית שמואל",
            ].map((city) => (
              <div
                key={city}
                className="rounded-2xl border border-[#E5D7AE] bg-white p-5 text-center shadow-sm"
              >
                <p className="font-semibold text-gray-800">{city}</p>
              </div>
            ))}
          </div>
        </section>

        {/* מתי לפנות */}
        <section className="mt-10 rounded-2xl border border-[#E5D7AE] bg-white p-7 md:p-9">
          <h2 className="text-2xl font-bold text-gray-900">
            מתי כדאי להזמין חשמלאי?
          </h2>

          <div className="mt-5 space-y-3 text-lg leading-8 text-gray-700">
            <p>• הפחת או אחד המפסקים קופץ שוב ושוב.</p>
            <p>• שקע או מפסק מתחמם, מריח שרוף או מראה סימני חריכה.</p>
            <p>• גוף תאורה לא עובד או מפיל את החשמל.</p>
            <p>• קיימת תקלה שלא ברור מה המקור שלה.</p>
            <p>• יש צורך בהחלפה או התקנה של אביזר חשמלי.</p>
          </div>

          <div className="mt-7 rounded-xl bg-[#F8F6F1] p-5">
            <p className="leading-7 text-gray-700">
              במקרה של ריח שרוף, התחממות חריגה או סימני חריכה,
              מומלץ להפסיק להשתמש בנקודה החשמלית עד לבדיקה.
            </p>
          </div>
        </section>

        {/* זמינות */}
        <section className="mt-10 text-center">
          <h2 className="text-2xl font-bold text-gray-900">
            זמינות באזור הקריות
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