import kolkataHero from '@/assets/kolkata_hero_372213a2_0.png';

export default function Hero() {
  return (
    <header
      className="h-screen bg-cover bg-center flex items-center justify-center text-center text-white pt-20"
      style={{
        backgroundImage: `linear-gradient(rgba(13, 27, 42, 0.6), rgba(13, 27, 42, 0.7)), url('${kolkataHero}')`,
      }}
    >
      <div className="max-w-2xl px-5 opacity-0 animate-fade-in">
        <h1 className="text-5xl md:text-6xl font-bold mb-5 leading-tight">
          Stay Smart. Stay Comfortable. Stay at Maximum Hotels.
        </h1>
        <p className="text-xl md:text-2xl mb-10 font-light text-gray-100">
          Kolkata's premier boutique hotel group — comfort, value, and warmth at every stay.
        </p>
        <div className="flex flex-col sm:flex-row gap-5 justify-center">
          <a href="https://bookmerihotel.com" target="_blank" rel="noopener noreferrer" className="btn-gold">
            Explore Our Hotels
          </a>
          <a href="https://bookmeristay.com" target="_blank" rel="noopener noreferrer" className="btn-outline">
            Book Now
          </a>
        </div>
      </div>
    </header>
  );
}
