/* ACZEN Footer - Dark premium footer
 * Design: Deep navy background, glassmorphism dividers
 * Brand: Exo 2, Navy #2E3191, Cyan #00AEEF
 */
import { Link } from 'wouter';
import { Phone, Mail, MapPin, Linkedin, Instagram } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const services = [
    { label: 'VAT Registration', href: '/services#tax-advisory' },
    { label: 'VAT Return Filing', href: '/services#tax-advisory' },
    { label: 'Tax Planning', href: '/services#tax-advisory' },
    { label: 'Monthly Accounting', href: '/services#accounting' },
    { label: 'Financial Reporting', href: '/services#accounting' },
    { label: 'Business Strategy', href: '/services#management' },
  ];

  const quickLinks = [
    { label: 'About Us', href: '/about' },
    { label: 'Our Services', href: '/services' },
    { label: 'Industries', href: '/industries' },
    { label: 'Resources', href: '/resources' },
    { label: 'Contact Us', href: '/contact' },
  ];

  return (
    <footer className="bg-[#060918] text-white">
      {/* Top gradient border */}
      <div className="h-px bg-gradient-to-r from-transparent via-[#00AEEF]/50 to-transparent" />

      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0">
                <img
                  src="/manus-storage/aczenlogo_7000987d.png"
                  alt="ACZEN Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <div className="text-white font-extrabold text-xl leading-tight tracking-wide" style={{ fontFamily: "'Exo 2', sans-serif" }}>
                  ACZEN
                </div>
                <div className="text-[#00AEEF] text-[10px] font-semibold tracking-[0.2em] uppercase">
                  CO W.L.L
                </div>
              </div>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-6" style={{ fontFamily: "'Exo 2', sans-serif", fontWeight: 300 }}>
              Professional Tax Advisory, Accounting & Bookkeeping, and Management Consultancy services in the Kingdom of Bahrain.
            </p>
            <p className="text-[#00AEEF] text-xs font-semibold tracking-[0.15em] uppercase mb-4">
              Compliance. Insight. Growth.
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-3">
              {[
                { icon: Linkedin, href: 'https://bh.linkedin.com/company/aczen-co-wll', label: 'LinkedIn' },
                { icon: Instagram, href: 'https://www.instagram.com/aczenbooks?igsh=OHVqb3lwZ291dWVh', label: 'Instagram' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-white/5 hover:bg-[#00AEEF]/20 border border-white/10 hover:border-[#00AEEF]/40 flex items-center justify-center text-white/50 hover:text-[#00AEEF] transition-all duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-[0.1em] uppercase mb-5" style={{ fontFamily: "'Exo 2', sans-serif" }}>
              Quick Links
            </h4>
            <ul className="flex flex-col gap-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <span className="text-white/50 hover:text-[#00AEEF] text-sm font-light transition-colors duration-200 flex items-center gap-2 group"
                      style={{ fontFamily: "'Exo 2', sans-serif" }}>
                      <span className="w-1 h-1 rounded-full bg-[#00AEEF]/40 group-hover:bg-[#00AEEF] transition-colors" />
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-[0.1em] uppercase mb-5" style={{ fontFamily: "'Exo 2', sans-serif" }}>
              Our Services
            </h4>
            <ul className="flex flex-col gap-2.5">
              {services.map((s) => (
                <li key={s.label}>
                  <Link href={s.href}>
                    <span className="text-white/50 hover:text-[#00AEEF] text-sm font-light transition-colors duration-200 flex items-center gap-2 group"
                      style={{ fontFamily: "'Exo 2', sans-serif" }}>
                      <span className="w-1 h-1 rounded-full bg-[#00AEEF]/40 group-hover:bg-[#00AEEF] transition-colors" />
                      {s.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-[0.1em] uppercase mb-5" style={{ fontFamily: "'Exo 2', sans-serif" }}>
              Contact Us
            </h4>
            <ul className="flex flex-col gap-4">
              <li>
                <a href="tel:+97333500361" className="flex items-start gap-3 group">
                  <div className="w-8 h-8 rounded-lg bg-[#2E3191]/40 border border-[#2E3191]/60 flex items-center justify-center flex-shrink-0 group-hover:bg-[#00AEEF]/20 group-hover:border-[#00AEEF]/40 transition-all duration-200">
                    <Phone className="w-3.5 h-3.5 text-[#00AEEF]" />
                  </div>
                  <div>
                    <p className="text-white/30 text-xs uppercase tracking-wider mb-0.5" style={{ fontFamily: "'Exo 2', sans-serif" }}>Phone</p>
                    <p className="text-white/70 text-sm group-hover:text-[#00AEEF] transition-colors" style={{ fontFamily: "'Exo 2', sans-serif" }}>+973 33500361</p>
                  </div>
                </a>
              </li>
              <li>
                <a href="mailto:info@aczenbooks.com" className="flex items-start gap-3 group">
                  <div className="w-8 h-8 rounded-lg bg-[#2E3191]/40 border border-[#2E3191]/60 flex items-center justify-center flex-shrink-0 group-hover:bg-[#00AEEF]/20 group-hover:border-[#00AEEF]/40 transition-all duration-200">
                    <Mail className="w-3.5 h-3.5 text-[#00AEEF]" />
                  </div>
                  <div>
                    <p className="text-white/30 text-xs uppercase tracking-wider mb-0.5" style={{ fontFamily: "'Exo 2', sans-serif" }}>Email</p>
                    <p className="text-white/70 text-sm group-hover:text-[#00AEEF] transition-colors" style={{ fontFamily: "'Exo 2', sans-serif" }}>info@aczenbooks.com</p>
                  </div>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#2E3191]/40 border border-[#2E3191]/60 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-3.5 h-3.5 text-[#00AEEF]" />
                  </div>
                  <div>
                    <p className="text-white/30 text-xs uppercase tracking-wider mb-0.5" style={{ fontFamily: "'Exo 2', sans-serif" }}>Address</p>
                    <p className="text-white/60 text-sm leading-relaxed" style={{ fontFamily: "'Exo 2', sans-serif", fontWeight: 300 }}>
                      Office No. 202, Building 21,<br />
                      Road 357, Block 304,<br />
                      Manama Center, Bahrain
                    </p>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5">
        <div className="container py-5">
          <div className="flex flex-col md:flex-row items-center justify-between gap-3">
            <p className="text-white/30 text-sm" style={{ fontFamily: "'Exo 2', sans-serif", fontWeight: 300 }}>
              &copy; {currentYear} ACZEN CO W.L.L. All Rights Reserved.
            </p>
            <p className="text-[#00AEEF]/60 text-xs font-semibold tracking-[0.15em] uppercase">
              Compliance. Insight. Growth.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
