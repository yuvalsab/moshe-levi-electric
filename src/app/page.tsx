import Image from "next/image";

export default function Home() {
  return (
    <main className="bg-[#F8F6F1] text-black">
      <section className="mx-auto grid min-h-[calc(100vh-90px)] max-w-6xl items-center gap-12 px-6 py-12 md:grid-cols-[0.9fr_1.1fr] md:py-14">
        
        {/* טקסט */}
        <div className="order-2 text-center md:order-1 md:text-right">
          <p className="mb-3 text-sm font-semibold tracking-wide text-[#8A6713]">
            שירותי חשמל לבית ולעסק
          </p>

          <h1 className="text-4xl font-bold leading-tight text-[#B58A1B] md:text-6xl">
            משה לוי חשמל
          </h1>

          <p className="mt-5 text-xl font-semibold text-gray-900 md:text-2xl">
            חשמלאי ראשי והנדסאי חשמל
          </p>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-gray-700 md:mx-0 md:text-lg">
            שירות מקצועי ואישי באזור הקריות, חיפה, עכו והסביבה.
            איתור תקלות, פחת שקופץ, שקעים ומפסקים, תאורה,
            שעוני שבת ועבודות בלוחות חשמל.
          </p>

          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row md:justify-start">
            <a
              href="https://wa.me/972542265174"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full rounded-xl bg-green-600 px-7 py-3 text-center font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-green-700 sm:w-auto"
            >
              שלחו הודעה בוואטסאפ
            </a>

            <a
              href="tel:0542265174"
              className="w-full rounded-xl border border-[#B58A1B] bg-white px-7 py-3 text-center font-semibold text-[#8A6713] shadow-sm transition hover:bg-[#B58A1B] hover:text-white sm:w-auto"
            >
              התקשרו עכשיו
            </a>
          </div>

          <p className="mt-6 text-sm text-gray-600">
            זמינות בעיקר בשעות אחר הצהריים והערב • בתיאום מראש
          </p>
        </div>

        {/* תמונה */}
        <div className="order-1 mx-auto w-full max-w-sm md:order-2 md:max-w-[420px]">
          <div className="relative">
            <div className="absolute -inset-2 rounded-[1.75rem] border border-[#D8C79A]" />

            <div className="relative overflow-hidden rounded-[1.75rem] shadow-lg">
              <Image
                src="/moshe-working.jpg.jpeg"
                alt="משה לוי חשמלאי בעבודה"
                width={900}
                height={1200}
                priority
                className="h-[390px] w-full object-cover md:h-[470px]"
              />
            </div>

            <div className="absolute bottom-4 right-4 rounded-xl bg-black/80 px-4 py-3 text-right text-white shadow-lg">
              <p className="font-bold text-[#D4AF37]">
                משה לוי
              </p>

              <p className="text-sm">
                חשמלאי ראשי והנדסאי חשמל
              </p>
            </div>
          </div>
        </div>

      </section>
    </main>
  );
}