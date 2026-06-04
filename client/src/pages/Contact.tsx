/* ACZEN Contact Page
 * Form, Google Maps, contact details, WhatsApp CTA
 * Design: Architectural Depth
 */
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from 'lucide-react';
import { MapView } from '@/components/Map';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: 'easeOut' as const }
  }),
};
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };

const contactInfo = [
  {
    icon: Phone,
    label: 'Phone',
    value: '+973 33500361',
    href: 'tel:+97333500361',
    color: '#00AEEF',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'info@aczenbooks.com',
    href: 'mailto:info@aczenbooks.com',
    color: '#2E3191',
  },
  {
    icon: MapPin,
    label: 'Address',
    value: 'Office No. 202, Building 21, Road 357, Salah Al Din Al Ayoobi Avenue, Block 304, Manama Center, Kingdom of Bahrain',
    href: 'https://maps.google.com/?q=Manama+Center+Bahrain',
    color: '#353D9E',
  },
  {
    icon: Clock,
    label: 'Working Hours',
    value: 'Sunday – Thursday: 8:00 AM – 6:00 PM',
    href: null,
    color: '#00AEEF',
  },
];

const services = [
  'Tax Advisory Services',
  'Accounting & Bookkeeping',
  'Management Consultancy',
  'VAT Registration',
  'Financial Reporting',
  'Business Strategy',
  'Other',
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate form submission
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setSubmitted(true);
  };

  const handleMapReady = (map: google.maps.Map) => {
    const geocoder = new google.maps.Geocoder();
    geocoder.geocode(
      { address: 'Manama Center, Block 304, Manama, Bahrain' },
      (results, status) => {
        if (status === 'OK' && results && results[0]) {
          const location = results[0].geometry.location;
          map.setCenter(location);
          map.setZoom(15);
          new google.maps.Marker({
            position: location,
            map,
            title: 'ACZEN CO W.L.L',
            icon: {
              path: google.maps.SymbolPath.CIRCLE,
              scale: 12,
              fillColor: '#2E3191',
              fillOpacity: 1,
              strokeColor: '#00AEEF',
              strokeWeight: 3,
            },
          });
          const infoWindow = new google.maps.InfoWindow({
            content: `
              <div style="font-family:'Exo 2',sans-serif;padding:8px;">
                <div style="font-weight:700;color:#0A0E2E;font-size:14px;margin-bottom:4px;">ACZEN CO W.L.L</div>
                <div style="color:#555;font-size:12px;">Office No. 202, Building 21</div>
                <div style="color:#555;font-size:12px;">Road 357, Block 304, Manama</div>
                <div style="color:#00AEEF;font-size:12px;margin-top:4px;">+973 33500361</div>
              </div>
            `,
          });
          new google.maps.Marker({
            position: location,
            map,
          }).addListener('click', () => infoWindow.open(map));
        }
      }
    );
  };

  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section
        className="relative pt-32 pb-20"
        style={{ background: 'linear-gradient(135deg, #060918 0%, #0A0E2E 60%, #2E3191 100%)' }}
      >
        <div className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(0,174,239,0.5) 1px, transparent 0)',
            backgroundSize: '40px 40px',
          }}
        />
        <div className="container relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-10 bg-[#00AEEF]" />
              <span className="aczen-section-label">Get In Touch</span>
            </div>
            <h1 className="text-white mb-5" style={{ fontFamily: "'Exo 2', sans-serif", fontWeight: 800, fontSize: 'clamp(32px, 5vw, 64px)', letterSpacing: '-0.02em', lineHeight: 1.1 }}>
              Contact <span className="aczen-gradient-text">ACZEN</span>
            </h1>
            <p className="text-white/60 text-lg leading-relaxed" style={{ fontFamily: "'Exo 2', sans-serif", fontWeight: 300 }}>
              Schedule a free consultation or reach out with any questions. Our team is ready to help your business.
            </p>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 60L1440 60L1440 15C1200 45 960 0 720 15C480 30 240 0 0 15L0 60Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-24 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Contact Info */}
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="lg:col-span-2 flex flex-col gap-6"
            >
              <motion.div variants={fadeUp}>
                <div className="flex items-center gap-3 mb-3">
                  <span className="h-px w-10 bg-[#00AEEF]" />
                  <span className="aczen-section-label">Contact Details</span>
                </div>
                <h2 className="text-[#0A0E2E] mb-2" style={{ fontFamily: "'Exo 2', sans-serif", fontWeight: 800, fontSize: 'clamp(22px, 2.5vw, 32px)', letterSpacing: '-0.02em' }}>
                  We're Here to Help
                </h2>
                <p className="text-gray-500 text-sm leading-relaxed" style={{ fontFamily: "'Exo 2', sans-serif", fontWeight: 300 }}>
                  Reach out through any of the channels below, or fill in the form and we'll get back to you within one business day.
                </p>
              </motion.div>

              {contactInfo.map((info, i) => (
                <motion.div key={info.label} custom={i} variants={fadeUp}>
                  {info.href ? (
                    <a href={info.href} target={info.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"
                      className="flex items-start gap-4 p-5 rounded-2xl border border-gray-100 hover:border-[#2E3191]/20 hover:shadow-md transition-all duration-200 group">
                      <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${info.color}15` }}>
                        <info.icon className="w-5 h-5" style={{ color: info.color }} />
                      </div>
                      <div>
                        <div className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: info.color, fontFamily: "'Exo 2', sans-serif" }}>{info.label}</div>
                        <div className="text-[#0A0E2E] text-sm font-medium group-hover:text-[#2E3191] transition-colors" style={{ fontFamily: "'Exo 2', sans-serif" }}>{info.value}</div>
                      </div>
                    </a>
                  ) : (
                    <div className="flex items-start gap-4 p-5 rounded-2xl border border-gray-100">
                      <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${info.color}15` }}>
                        <info.icon className="w-5 h-5" style={{ color: info.color }} />
                      </div>
                      <div>
                        <div className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: info.color, fontFamily: "'Exo 2', sans-serif" }}>{info.label}</div>
                        <div className="text-[#0A0E2E] text-sm font-medium" style={{ fontFamily: "'Exo 2', sans-serif" }}>{info.value}</div>
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}

              {/* WhatsApp CTA */}
              <motion.div variants={fadeUp}>
                <a
                  href="https://wa.me/97333500361?text=Hello%20ACZEN%2C%20I%20would%20like%20to%20inquire%20about%20your%20services."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-5 rounded-2xl text-white font-semibold transition-all duration-200 hover:shadow-lg hover:scale-[1.01]"
                  style={{ background: 'linear-gradient(135deg, #25D366 0%, #128C7E 100%)', fontFamily: "'Exo 2', sans-serif" }}
                >
                  <svg viewBox="0 0 24 24" className="w-6 h-6 fill-white flex-shrink-0" xmlns="http://www.w3.org/2000/svg">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                  </svg>
                  <div>
                    <div className="text-sm font-bold">Chat on WhatsApp</div>
                    <div className="text-white/80 text-xs">Quick response guaranteed</div>
                  </div>
                </a>
              </motion.div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="lg:col-span-3"
            >
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
                {submitted ? (
                  <div className="flex flex-col items-center justify-center py-16 text-center">
                    <div className="w-16 h-16 rounded-full bg-[#00AEEF]/15 flex items-center justify-center mb-5">
                      <CheckCircle className="w-8 h-8 text-[#00AEEF]" />
                    </div>
                    <h3 className="text-[#0A0E2E] font-bold text-2xl mb-3" style={{ fontFamily: "'Exo 2', sans-serif" }}>Message Sent!</h3>
                    <p className="text-gray-500 text-sm max-w-sm" style={{ fontFamily: "'Exo 2', sans-serif", fontWeight: 300 }}>
                      Thank you for reaching out. Our team will review your inquiry and get back to you within one business day.
                    </p>
                    <button
                      onClick={() => { setSubmitted(false); setFormData({ name: '', email: '', phone: '', company: '', service: '', message: '' }); }}
                      className="mt-6 text-[#2E3191] font-semibold text-sm hover:text-[#00AEEF] transition-colors"
                      style={{ fontFamily: "'Exo 2', sans-serif" }}
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                    <div className="mb-2">
                      <h3 className="text-[#0A0E2E] font-bold text-xl mb-1" style={{ fontFamily: "'Exo 2', sans-serif" }}>Schedule a Free Consultation</h3>
                      <p className="text-gray-400 text-sm" style={{ fontFamily: "'Exo 2', sans-serif", fontWeight: 300 }}>Fill in the form below and we'll be in touch shortly.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-semibold text-gray-600 uppercase tracking-wider" style={{ fontFamily: "'Exo 2', sans-serif" }}>Full Name *</label>
                        <input
                          type="text" name="name" value={formData.name} onChange={handleChange} required
                          placeholder="Your full name"
                          className="px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#2E3191] focus:ring-2 focus:ring-[#2E3191]/10 transition-all"
                          style={{ fontFamily: "'Exo 2', sans-serif" }}
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-semibold text-gray-600 uppercase tracking-wider" style={{ fontFamily: "'Exo 2', sans-serif" }}>Email Address *</label>
                        <input
                          type="email" name="email" value={formData.email} onChange={handleChange} required
                          placeholder="your@email.com"
                          className="px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#2E3191] focus:ring-2 focus:ring-[#2E3191]/10 transition-all"
                          style={{ fontFamily: "'Exo 2', sans-serif" }}
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-semibold text-gray-600 uppercase tracking-wider" style={{ fontFamily: "'Exo 2', sans-serif" }}>Phone Number</label>
                        <input
                          type="tel" name="phone" value={formData.phone} onChange={handleChange}
                          placeholder="+973 XXXX XXXX"
                          className="px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#2E3191] focus:ring-2 focus:ring-[#2E3191]/10 transition-all"
                          style={{ fontFamily: "'Exo 2', sans-serif" }}
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-semibold text-gray-600 uppercase tracking-wider" style={{ fontFamily: "'Exo 2', sans-serif" }}>Company Name</label>
                        <input
                          type="text" name="company" value={formData.company} onChange={handleChange}
                          placeholder="Your company"
                          className="px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#2E3191] focus:ring-2 focus:ring-[#2E3191]/10 transition-all"
                          style={{ fontFamily: "'Exo 2', sans-serif" }}
                        />
                      </div>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-semibold text-gray-600 uppercase tracking-wider" style={{ fontFamily: "'Exo 2', sans-serif" }}>Service of Interest</label>
                      <select
                        name="service" value={formData.service} onChange={handleChange}
                        className="px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-800 focus:outline-none focus:border-[#2E3191] focus:ring-2 focus:ring-[#2E3191]/10 transition-all bg-white"
                        style={{ fontFamily: "'Exo 2', sans-serif" }}
                      >
                        <option value="">Select a service...</option>
                        {services.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-semibold text-gray-600 uppercase tracking-wider" style={{ fontFamily: "'Exo 2', sans-serif" }}>Message *</label>
                      <textarea
                        name="message" value={formData.message} onChange={handleChange} required rows={4}
                        placeholder="Tell us about your business and what you need help with..."
                        className="px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#2E3191] focus:ring-2 focus:ring-[#2E3191]/10 transition-all resize-none"
                        style={{ fontFamily: "'Exo 2', sans-serif" }}
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={loading}
                      className="aczen-btn-primary py-4 rounded-xl text-base flex items-center justify-center gap-2 disabled:opacity-60"
                    >
                      {loading ? (
                        <span className="flex items-center gap-2"><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Sending...</span>
                      ) : (
                        <span className="flex items-center gap-2"><Send className="w-4 h-4" /> Send Message</span>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Google Maps */}
      <section className="py-0">
        <div className="h-[400px] w-full">
          <MapView
            onMapReady={handleMapReady}
            className="w-full h-full"
            initialCenter={{ lat: 26.2235, lng: 50.5876 }}
            initialZoom={13}
          />
        </div>
      </section>
    </div>
  );
}
