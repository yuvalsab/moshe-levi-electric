import Link from "next/link";

const areas = [
  { name: "הקריות", href: "/areas/krayot" },
  { name: "חיפה", href: "/areas/haifa" },
  { name: "עכו", href: "/areas/akko" },
  { name: "נשר", href: "/areas/nesher" },
];

export default function AreasPage() {
  return (
    <main className="min-h-screen bg-[#F8F6F1] px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-[#B58A1B] md:text-5xl">
            אזורי השירות שלנו
          </h1>

          <p className="mt-4 text-lg text-gray-600">
              שירותי חשמל לבית ולעסק בקריות, חיפה, עכו והסביבה

          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {areas.map((area) => (
            <Link
              key={area.name}
              href={area.href}
              className="rounded-2xl border border-[#E5D7AE] bg-white p-8 text-center shadow-sm transition hover:-translate-y-1 hover:border-[#B58A1B] hover:shadow-md"
            >
              <h2 className="text-xl font-semibold">
                {area.name}
              </h2>
            </Link>
          ))}
        </div>

        <div className="mx-auto mt-14 max-w-3xl text-center">
          <p className="text-gray-700">
            משה לוי חשמל מעניק שירות בעיקר בשעות אחר הצהריים והערב,
            בתיאום מראש ובהתאם לזמינות באזור.
          </p>
        </div>
      </div>
    </main>
  );
}