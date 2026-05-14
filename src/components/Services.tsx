export default function Services() {
  const services = [
    { icon: '🛏️', label: 'Air Conditioned Rooms' },
    { icon: '📶', label: 'Free High-Speed WiFi' },
    { icon: '🍳', label: 'Complimentary Breakfast' },
    { icon: '🔒', label: '24x7 Safety & Security' },
    { icon: '🛎️', label: '24x7 Room Service' },
    { icon: '🛗', label: 'Elevator Access' },
    { icon: '🚿', label: 'Hot & Cold Showers' },
    { icon: '☕', label: 'In-Room Tea/Coffee' },
    { icon: '🎉', label: 'Banquet & Event Space' },
  ];

  return (
    <section id="services" className="section-padding bg-primary text-white reveal">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="section-title text-white">What We Offer</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {services.map((service) => (
            <div
              key={service.label}
              className="bg-white bg-opacity-5 p-8 rounded-sm border border-white border-opacity-10 text-center hover:bg-opacity-10 hover:border-accent transition-all"
            >
              <div className="text-4xl mb-4">{service.icon}</div>
              <div className="text-lg font-normal tracking-wide">{service.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
