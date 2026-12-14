import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "אודות",
  description:
    "משה לוי חשמל - חשמלאי ראשי והנדסאי חשמל, המספק שירותי חשמל לבית ולעסק באזור הקריות, חיפה, עכו והסביבה.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#F8F6F1] px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-[#B58A1B] md:text-5xl">
            אודות משה לוי חשמל
          </h1>

          <p className="mt-4 text-lg text-gray-600">
            שירותי חשמל מקצועיים לבית ולעסק
          </p>
        </div>

        <div className="mt-12 grid items-center gap-10 rounded-2xl border border-[#E5D7AE] bg-white p-8 shadow-sm md:grid-cols-2 md:p-10">
          {/* תמונה */}
          <div className="relative overflow-hidden rounded-2xl">
            <Image
              src="/moshe-about.jpg.jpeg"
              alt="משה לוי חשמלאי ראשי והנדסאי חשמל"
              width={800}
              height={1000}
              className="h-[360px] w-full object-cover md:h-[400px]"
            />
          </div>

          {/* טקסט */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900">
              משה לוי
            </h2>

            <p className="mt-2 font-semibold text-[#8A6713]">
              חשמלאי ראשי והנדסאי חשמל
            </p>

            <p className="mt-6 text-lg leading-8 text-gray-700">
              משה לוי חשמל מעניק שירותי חשמל לבית ולעסק באזור הקריות,
              חיפה, עכו והסביבה.
            </p>

            <p className="mt-4 text-lg leading-8 text-gray-700">
              השירות כולל איתור ותיקון תקלות חשמל, טיפול בפחת שקופץ,
              שקעים ומפסקים, התקנת גופי תאורה, שעוני שבת,
              עבודות בלוחות חשמל ועבודות נוספות בהתאם לצורך.
            </p>

            <p className="mt-4 text-lg leading-8 text-gray-700">
              הדגש הוא על עבודה מקצועית, שירות אישי, שקיפות מול הלקוח
              והסבר ברור על התקלה והפתרון לפני ביצוע העבודה.
            </p>

            <p className="mt-4 text-lg leading-8 text-gray-700">
              השירות ניתן בעיקר בשעות אחר הצהריים והערב ובתיאום מראש.
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          <div className="rounded-2xl border border-[#E5D7AE] bg-white p-6 text-center">
            <h3 className="font-bold text-[#B58A1B]">
              מקצועיות
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-600">
              בדיקה מסודרת לפני ביצוע תיקון או החלפת רכיבים.
            </p>
          </div>

          <div className="rounded-2xl border border-[#E5D7AE] bg-white p-6 text-center">
            <h3 className="font-bold text-[#B58A1B]">
              שקיפות
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-600">
              הסבר ברור על מקור התקלה והעבודה הנדרשת.
            </p>
          </div>

          <div className="rounded-2xl border border-[#E5D7AE] bg-white p-6 text-center">
            <h3 className="font-bold text-[#B58A1B]">
              שירות אישי
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-600">
              מענה ישיר ותיאום השירות בהתאם לצורך ולזמינות.
            </p>
          </div>
        </div>

        <div className="mt-12 text-center">
          <p className="text-lg font-medium text-gray-800">
            צריכים חשמלאי?
          </p>

          <div className="mt-5 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="https://wa.me/972542265174"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-green-600 px-7 py-3 font-semibold text-white transition hover:bg-green-700"
            >
              שלחו הודעה בוואטסאפ
            </a>

            <a
              href="tel:0542265174"
              className="rounded-xl border border-[#B58A1B] bg-white px-7 py-3 font-semibold text-[#8A6713] transition hover:bg-[#B58A1B] hover:text-white"
            >
              התקשרו עכשיו
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}