export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#08111a] text-gray-400 py-16">
      <div className="container-custom">
        <div className="grid md:grid-cols-3 gap-10 mb-10 pb-10 border-b border-white border-opacity-10">
          {/* Logo & Social */}
          <div>
            <a href="#" className="text-2xl font-bold tracking-widest font-serif mb-4 block">
              <span className="text-accent">MAXIMUM</span> <span className="text-white">HOSPITALITY</span>
            </a>
            <div className="flex gap-4 mt-6">
              <a
                href="#"
                className="w-9 h-9 bg-white bg-opacity-10 flex items-center justify-center rounded-full hover:bg-accent hover:text-primary transition-all"
              >
                <i className="fab fa-facebook-f"></i>
              </a>
              <a
                href="#"
                className="w-9 h-9 bg-white bg-opacity-10 flex items-center justify-center rounded-full hover:bg-accent hover:text-primary transition-all"
              >
                <i className="fab fa-instagram"></i>
              </a>
              <a
                href="#"
                className="w-9 h-9 bg-white bg-opacity-10 flex items-center justify-center rounded-full hover:bg-accent hover:text-primary transition-all"
              >
                <i className="fab fa-whatsapp"></i>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white text-lg font-bold mb-5">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <a href="#about" className="hover:text-accent hover:pl-1 transition-all">
                  About Us
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-accent hover:pl-1 transition-all">
                  Services
                </a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-accent hover:pl-1 transition-all">
                  Why Choose Us
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-accent hover:pl-1 transition-all">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Properties */}
          <div>
            <h4 className="text-white text-lg font-bold mb-5">Our Properties</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="hover:text-accent hover:pl-1 transition-all">
                  Best Inn By BookMeriHotel
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent hover:pl-1 transition-all">
                  Dover Inn By BookMeriHotel
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent hover:pl-1 transition-all">
                  Hotel Consulate
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center text-sm text-gray-600">
          <p>© {currentYear} Maximum Hospitality. All Rights Reserved.</p>
          <p className="text-xs mt-2 opacity-60">Powered by BookMeriHotel.in & MaximumHotels.in</p>
        </div>
      </div>
    </footer>
  );
}
