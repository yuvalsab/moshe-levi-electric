import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "צור קשר",
  description:
    "יצירת קשר עם משה לוי חשמל - חשמלאי ראשי והנדסאי חשמל באזור הקריות, חיפה, עכו והסביבה.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#F8F6F1] px-6 py-20">
      <div className="mx-auto max-w-4xl">

        <div className="text-center">
          <h1 className="text-4xl font-bold text-[#B58A1B] md:text-5xl">
            צור קשר
          </h1>

          <p className="mt-4 text-lg text-gray-600">
            צריכים חשמלאי? אפשר ליצור קשר ישירות בטלפון או בוואטסאפ
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">

          <div className="rounded-2xl border border-[#E5D7AE] bg-white p-8 text-center shadow-sm">
            <h2 className="text-2xl font-bold">
              טלפון
            </h2>

            <p className="mt-4 text-lg text-gray-600">
              לשיחה ותיאום שירות
            </p>

            <a
              href="tel:0542265174"
              className="mt-6 inline-block rounded-xl border border-[#B58A1B] px-7 py-3 font-semibold text-[#8A6713] transition hover:bg-[#B58A1B] hover:text-white"
            >
              054-226-5174
            </a>
          </div>

          <div className="rounded-2xl border border-[#E5D7AE] bg-white p-8 text-center shadow-sm">
            <h2 className="text-2xl font-bold">
              WhatsApp
            </h2>

            <p className="mt-4 text-lg text-gray-600">
              אפשר לשלוח הודעה ולצרף תמונה של התקלה
            </p>

            <a
              href="https://wa.me/972542265174"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block rounded-xl bg-green-600 px-7 py-3 font-semibold text-white transition hover:bg-green-700"
            >
              שלחו הודעה
            </a>
          </div>

        </div>

        <div className="mt-8 rounded-2xl border border-[#E5D7AE] bg-white p-8 text-center shadow-sm">
          <h2 className="text-2xl font-bold">
            אזורי שירות
          </h2>

          <p className="mt-4 leading-7 text-gray-600">
            הקריות, חיפה, עכו, נשר והסביבה הקרובה.
          </p>

          <p className="mt-3 text-gray-600">
            השירות ניתן בעיקר בשעות אחר הצהריים והערב ובתיאום מראש.
          </p>
        </div>

      </div>
    </main>
  );
}