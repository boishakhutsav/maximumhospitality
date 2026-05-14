import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Inquiry',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission here
    setFormData({ name: '', email: '', phone: '', subject: 'General Inquiry', message: '' });
  };

  return (
    <section id="contact" className="section-padding bg-muted reveal">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="section-title">Get In Touch</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-0 bg-white shadow-lg rounded-sm overflow-hidden">
          {/* Contact Info */}
          <div className="bg-primary text-white p-12">
            <h3 className="text-2xl font-bold text-accent mb-8">Contact Info</h3>

            <div className="space-y-6">
              <div className="flex gap-4">
                <i className="fas fa-map-marker-alt text-accent text-xl mt-1 flex-shrink-0"></i>
                <div>
                  <strong>Head Office:</strong>
                  <p className="text-gray-300 mt-1">1/7b, Dover Lane, Dover Terrace, Ballygunge, Calcutta, West Bengal</p>
                </div>
              </div>

              <div className="flex gap-4">
                <i className="fas fa-phone-alt text-accent text-xl mt-1 flex-shrink-0"></i>
                <div>
                  <strong>Phone:</strong>
                  <p className="text-gray-300 mt-1">+91 8017716055 | +91 9831295407</p>
                </div>
              </div>

              <div className="flex gap-4">
                <i className="far fa-envelope text-accent text-xl mt-1 flex-shrink-0"></i>
                <div>
                  <strong>Email:</strong>
                  <p className="text-gray-300 mt-1">
                    <a href="mailto:info@maximumhotels.in" className="hover:text-accent transition-colors">
                      info@maximumhotels.in
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <i className="fab fa-whatsapp text-accent text-xl mt-1 flex-shrink-0"></i>
                <div>
                  <strong>WhatsApp:</strong>
                  <p className="text-gray-300 mt-1">+91 8017716055</p>
                </div>
              </div>

              <div className="flex gap-4">
                <i className="far fa-clock text-accent text-xl mt-1 flex-shrink-0"></i>
                <div>
                  <strong>Business Hours:</strong>
                  <p className="text-gray-300 mt-1">Mon–Sat, 10:30 AM – 7:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="p-12">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-sm font-sans text-base focus:outline-none focus:border-accent"
                />
              </div>

              <div>
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-sm font-sans text-base focus:outline-none focus:border-accent"
                />
              </div>

              <div>
                <input
                  type="tel"
                  name="phone"
                  placeholder="Your Phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-sm font-sans text-base focus:outline-none focus:border-accent"
                />
              </div>

              <div>
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-sm font-sans text-base focus:outline-none focus:border-accent"
                >
                  <option>Subject: General Inquiry</option>
                  <option>Hotel Booking</option>
                  <option>B2B Partnership</option>
                  <option>Event Booking</option>
                </select>
              </div>

              <div>
                <textarea
                  name="message"
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 border border-gray-300 rounded-sm font-sans text-base focus:outline-none focus:border-accent resize-none"
                ></textarea>
              </div>

              <button type="submit" className="btn-gold">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
