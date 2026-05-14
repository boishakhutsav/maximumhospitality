export default function About() {
  const stats = [
    { number: '3+', label: 'Properties Across Kolkata' },
    { number: '10000+', label: 'Happy Guests Every Year' },
    { number: '2015', label: 'Serving Kolkata Since' },
  ];

  return (
    <section id="about" className="section-padding reveal">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="section-title">About Maximum Hospitality</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-lg text-gray-600 leading-relaxed">
              Maximum Hospitality is a renowned hospitality management company based in Kolkata, West Bengal. We believe
              a great stay shouldn't come at a high price. Our hotels are thoughtfully designed to give guests what
              matters most: a convenient location, a restful night's sleep, and a delicious complimentary hot breakfast
              — all at a price that won't break the bank.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Wherever your journey takes you, Maximum Hotels helps you get there comfortably and affordably. We also
              invite hotel and resort owners to collaborate with us through our management and branding expertise,
              extending the BookMeriHotel experience across more properties.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="border border-gray-200 border-b-4 border-b-accent p-6 text-center bg-white shadow-md hover:shadow-lg hover:-translate-y-1 transition-all"
              >
                <div className="text-3xl font-bold text-primary mb-2">{stat.number}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
