export default function WhyUs() {
  const features = [
    {
      icon: 'fas fa-map-marked-alt',
      title: 'Prime Locations',
      description: 'All our properties are strategically located in central Kolkata, ensuring easy access to transport, business hubs, and attractions.',
    },
    {
      icon: 'fas fa-gem',
      title: 'Affordable Luxury',
      description: 'We deliver hotel-grade comfort and service at prices that suit every traveller — without compromising on quality.',
    },
    {
      icon: 'fas fa-heart',
      title: 'Warm Hospitality',
      description: 'Our staff is trained to offer personalized, attentive service from check-in to check-out — every guest, every time.',
    },
    {
      icon: 'fas fa-shield-alt',
      title: 'Trusted Brand',
      description: 'Operating under Maximum Hospitality and BookMeriHotel brands, we are recognized across Kolkata\'s hospitality landscape.',
    },
  ];

  return (
    <section id="why-us" className="section-padding reveal">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="section-title">Why Maximum Hospitality?</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {features.map((feature) => (
            <div key={feature.title} className="flex gap-6">
              <div className="w-16 h-16 bg-white border-2 border-accent rounded-full flex items-center justify-center flex-shrink-0">
                <i className={`${feature.icon} text-2xl text-accent`}></i>
              </div>
              <div>
                <h4 className="text-2xl font-bold text-primary mb-3">{feature.title}</h4>
                <p className="text-gray-700">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
