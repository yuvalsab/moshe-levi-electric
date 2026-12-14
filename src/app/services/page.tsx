import Link from "next/link";

const services = [
  {
    name: "איתור תקלות וקצרים",
    description:
      "איתור מקור התקלה בצורה מסודרת לפני החלפת רכיבים או ביצוע תיקון.",
    href: "/services/electrical-faults",
  },
  {
    name: "טיפול בפחת שקופץ",
    description:
      "איתור זליגות חשמל ובידוד המעגל החשוד עד למציאת מקור התקלה.",
    href: "/services/rcd-tripping",
  },
  {
    name: "שקעים ומפסקים",
    description:
      "טיפול בשקעים ומפסקים תקולים, שרופים, רופפים או מתחממים.",
    href: "/services/sockets-switches",
  },
  {
    name: "התקנת גופי תאורה",
    description:
      "התקנה והחלפה של גופי תאורה ובדיקת תקינות נקודת החשמל.",
    href: "/services/lighting",
  },
  {
    name: "שעוני שבת",
    description:
      "התקנה, החלפה ובדיקת שעוני שבת למעגלים קיימים בבית ובעסק.",
    href: "/services/shabbat-timer",
  },
  {
    name: "עבודות בלוחות חשמל",
    description:
      "בדיקות, איתור תקלות והחלפת רכיבים בלוחות חשמל בהתאם לצורך.",
    href: "/services/electrical-panels",
  },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-white px-6 py-20">
      <div className="mx-auto max-w-6xl">

        <div className="text-center">
          <h1 className="text-4xl font-bold text-[#B58A1B] md:text-5xl">
            השירותים שלנו
          </h1>

          <p className="mt-4 text-lg text-gray-600">
            שירותי חשמל מקצועיים לבית ולעסק
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Link
              key={service.name}
              href={service.href}
              className="group flex min-h-[220px] flex-col justify-between rounded-2xl border border-[#E5D7AE] bg-[#F8F6F1] p-8 text-right shadow-sm transition hover:-translate-y-1 hover:border-[#B58A1B] hover:shadow-md"
            >
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  {service.name}
                </h2>

                <p className="mt-4 leading-7 text-gray-600">
                  {service.description}
                </p>
              </div>

              <div className="mt-6 font-semibold text-[#8A6713] transition group-hover:text-[#B58A1B]">
                למידע נוסף ←
              </div>
            </Link>
          ))}
        </div>

      </div>
    </main>
  );
}