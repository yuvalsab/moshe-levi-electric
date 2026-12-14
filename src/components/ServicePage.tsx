import Link from "next/link";

type ServicePageProps = {
  title: string;
  intro: string;
  details: string;
  importantNote?: string;
};

export default function ServicePage({
  title,
  intro,
  details,
  importantNote,
}: ServicePageProps) {
  return (
    <main className="min-h-screen bg-[#F8F6F1] px-6 py-20">
      <div className="mx-auto max-w-4xl text-center">
        <div className="mb-8 text-right">
          <Link
            href="/services"
            className="inline-flex items-center rounded-lg border border-[#D8C79A] bg-white px-4 py-2 text-sm font-medium text-[#8A6713] transition hover:bg-[#F1E8CF]"
          >
            חזרה לשירותים →
          </Link>
        </div>

        <h1 className="text-4xl font-bold text-[#B58A1B] md:text-5xl">
          {title}
        </h1>

        <p className="mt-6 text-lg leading-8 text-gray-700">
          {intro}
        </p>

        <p className="mt-4 text-lg leading-8 text-gray-700">
          {details}
        </p>

        {importantNote && (
          <div className="mx-auto mt-8 max-w-2xl rounded-2xl border border-[#E5D7AE] bg-white p-6">
            <p className="leading-7 text-gray-700">
              {importantNote}
            </p>
          </div>
        )}

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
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
    </main>
  );
}