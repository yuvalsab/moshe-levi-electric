import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "עבודות בלוחות חשמל",
  description:
    "עבודות ותיקונים בלוחות חשמל לבית ולעסק באזור הקריות, חיפה ועכו. בדיקת לוח, החלפת רכיבים, טיפול בחיבורים ותקלות בהתאם לצורך.",
};

export default function ElectricalPanelsPage() {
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
            בדיקה וטיפול בלוחות חשמל
          </p>

          <h1 className="mt-3 text-4xl font-bold text-[#B58A1B] md:text-5xl">
            עבודות בלוחות חשמל
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-700">
            לוח החשמל מרכז את ההגנות והמעגלים של הבית או העסק.
            כאשר יש בו תקלה, חשוב לבדוק את מקור הבעיה לפני שמחליפים רכיבים.
          </p>
        </section>

        <section className="mt-12 rounded-2xl border border-[#E5D7AE] bg-white p-7 shadow-sm md:p-10">
          <h2 className="text-2xl font-bold text-gray-900">
            אילו תקלות יכולות להופיע בלוח החשמל?
          </h2>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {[
              "מאמ״ת שקופץ שוב ושוב",
              "רכיב שמתחמם",
              "חיבור רופף",
              "סימני חריכה או ריח שרוף",
              "מעגל שלא מקבל מתח",
              "רכיב בלוח שאינו פועל כראוי",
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
            מה כוללת הבדיקה?
          </h2>

          <p className="mt-5 text-lg leading-8 text-gray-700">
            הבדיקה מתבצעת בהתאם לסוג התקלה ולמצב הלוח,
            ויכולה לכלול בדיקת רכיבים, חיבורים, מעגלים
            והגנות רלוונטיות.
          </p>

          <p className="mt-4 text-lg leading-8 text-gray-700">
            במידת הצורך ניתן לבצע החלפה של רכיבים תקולים,
            חיזוק חיבורים וטיפול בתקלה בהתאם לממצאים בשטח.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-center text-2xl font-bold text-gray-900">
            מתי כדאי להזמין בדיקה של הלוח?
          </h2>

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            <div className="rounded-2xl border border-[#E5D7AE] bg-white p-6 text-center shadow-sm">
              <p className="font-bold text-[#B58A1B]">
                מפסק שקופץ
              </p>

              <p className="mt-3 leading-7 text-gray-600">
                כאשר אותו מפסק מנתק שוב ושוב ולא ברור מה מקור התקלה.
              </p>
            </div>

            <div className="rounded-2xl border border-[#E5D7AE] bg-white p-6 text-center shadow-sm">
              <p className="font-bold text-[#B58A1B]">
                התחממות או ריח
              </p>

              <p className="mt-3 leading-7 text-gray-600">
                כאשר מורגשת התחממות חריגה או ריח שרוף באזור הלוח.
              </p>
            </div>

            <div className="rounded-2xl border border-[#E5D7AE] bg-white p-6 text-center shadow-sm">
              <p className="font-bold text-[#B58A1B]">
                תקלה באחד המעגלים
              </p>

              <p className="mt-3 leading-7 text-gray-600">
                כאשר חלק מהבית או העסק אינו מקבל חשמל כרגיל.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-10 rounded-2xl border border-[#E5D7AE] bg-white p-7 md:p-9">
          <h2 className="text-2xl font-bold text-gray-900">
            בטיחות לפני הכול
          </h2>

          <p className="mt-5 text-lg leading-8 text-gray-700">
            אין לפתוח או לגעת ברכיבים בתוך לוח החשמל ללא הכשרה מתאימה.
            אם יש ריח שרוף, סימני חריכה, רעש חריג או התחממות,
            מומלץ להזמין בדיקה מקצועית.
          </p>
        </section>

        <section className="mt-10 text-center">
          <h2 className="text-2xl font-bold text-gray-900">
            עבודות בלוחות חשמל באזור הקריות, חיפה ועכו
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