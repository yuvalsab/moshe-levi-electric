const services = [
  "איתור תקלות וקצרים",
  "טיפול בפחת שקופץ",
  "שקעים ומפסקים",
  "התקנת גופי תאורה",
  "שעוני שבת",
  "עבודות בלוחות חשמל",
];

export default function Services() {
  return (
    <section id="services" className="bg-white px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-[#B58A1B] md:text-4xl">
            השירותים שלנו
          </h2>

          <p className="mt-4 text-gray-600">
            שירותי חשמל מקצועיים לבית ולעסק
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service}
              className="rounded-2xl border border-[#E5D7AE] bg-[#F8F6F1] p-6 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <h3 className="text-lg font-semibold">{service}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}