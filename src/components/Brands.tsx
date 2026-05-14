export default function Brands() {
  const brands = [
    {
      name: 'Maximum Hotels',
      url: 'maximumhotels.in',
      link: 'https://www.bookmerihotel.com',
      description: 'Premium hotel management and brand operations across Kolkata. We specialize in turning properties into landmarks.',
      buttonLabel: 'Visit Site',
      buttonStyle: 'btn-outline',
    },
    {
      name: 'BookMeriHotel',
      url: 'bookmerihotel.com',
      link: 'https://bookmerihotel.com',
      description: 'Your one-stop online platform for booking boutique stays in Kolkata with real-time availability and best rates.',
      buttonLabel: 'Book A Stay',
      buttonStyle: 'btn-gold',
    },
  ];

  return (
    <section id="brands" className="section-padding bg-muted reveal">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="section-title">Our Brands</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {brands.map((brand) => (
            <div
              key={brand.name}
              className="bg-white p-10 border-l-4 border-l-accent shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all"
            >
              <h3 className="text-2xl font-bold text-primary mb-2">{brand.name}</h3>
              <a href={brand.link} className="text-accent font-bold text-sm uppercase tracking-wider mb-4 block">
                {brand.url}
              </a>
              <p className="text-gray-700 mb-6">{brand.description}</p>
              <a
                href={brand.link}
                target="_blank"
                rel="noopener noreferrer"
                className={brand.buttonStyle}
              >
                {brand.buttonLabel}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
