import propertyRoom1 from '@/assets/property_room_1_50dcb96c_0.png';
import propertyRoom2 from '@/assets/property_room_2_2dd8440f_0.png';
import propertyRoom3 from '@/assets/property_room_3_cf08ab9d_0.png';

export default function Properties() {
  const properties = [
    {
      id: 1,
      location: 'Bhawanipur, Central Kolkata',
      name: 'Best Inn By BookMeriHotel',
      address: '132B Harish Mukherjee Road',
      description: 'A premium boutique hotel located just 5 minutes from the iconic Kalighat Temple. Offers 20 meticulously planned rooms including Deluxe, Super Deluxe, and Family rooms.',
      tags: ['20 Rooms', 'Central Location', 'Family Rooms'],
      image: propertyRoom1,
      link: 'https://bookmerihotel.in/best-inn',
    },
    {
      id: 2,
      location: 'Gariahat, South Kolkata',
      name: 'Dover Inn By BookMeriHotel',
      address: 'Dover Lane, Opp. Gariahat',
      description: 'Recently renovated boutique hotel with a vibrant open-air café "Cafeteen", 1200 sqft banquet/event space, and hi-speed WiFi. Ideal for business stays and family visits.',
      tags: ['Banquet Space', 'Open Air Café', 'Renovated'],
      image: propertyRoom2,
      link: 'https://bookmerihotel.in/dover-inn',
    },
    {
      id: 3,
      location: 'Kasba, South Kolkata',
      name: 'Hotel Consulate',
      address: '318 Shantipally, Near DPS Ruby',
      description: 'Centrally located in South Kolkata\'s business and commercial hub. Close to major hospitals, Ruby Park, and Acropolis Mall. The perfect base for business.',
      tags: ['Business Hub', 'Near Hospitals', 'Premium Location'],
      image: propertyRoom3,
      link: 'https://bookmerihotel.in/hotel-consulate',
    },
  ];

  return (
    <section id="properties" className="section-padding reveal">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="section-title">Our Properties</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {properties.map((property) => (
            <div
              key={property.id}
              className="bg-white rounded-sm shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-2 transition-all flex flex-col"
            >
              <div className="h-64 overflow-hidden">
                <img
                  src={property.image}
                  alt={property.name}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
              </div>

              <div className="p-6 flex flex-col flex-grow">
                <div className="text-accent text-xs font-bold uppercase tracking-wider mb-1">
                  {property.location}
                </div>
                <h3 className="text-2xl font-bold text-primary mb-2">{property.name}</h3>
                <div className="flex items-start gap-2 text-sm text-gray-600 mb-4">
                  <i className="fas fa-map-marker-alt text-accent mt-1 flex-shrink-0"></i>
                  <span>{property.address}</span>
                </div>
                <p className="text-gray-700 mb-4 flex-grow">{property.description}</p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {property.tags.map((tag) => (
                    <span key={tag} className="text-xs bg-gray-100 text-primary px-3 py-1 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>

                <a href={property.link} target="_blank" rel="noopener noreferrer" className="btn-gold">
                  View Hotel
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
