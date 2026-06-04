/* ACZEN Navbar - Architectural Depth Design
 * Glassmorphism sticky nav with scroll-aware transparency
 * Brand: Exo 2, Navy #2E3191, Cyan #00AEEF
 */
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { Menu, X, ChevronDown, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  {
    label: 'Services',
    href: '/services',
    children: [
      { label: 'Tax Advisory Services', href: '/services#tax-advisory' },
      { label: 'Accounting & Bookkeeping', href: '/services#accounting' },
      { label: 'Management Consultancy', href: '/services#management' },
    ],
  },
  { label: 'Industries', href: '/industries' },
  { label: 'Resources', href: '/resources' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [location]);

  const isActive = (href: string) => {
    if (href === '/') return location === '/';
    return location.startsWith(href);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#0A0E2E]/95 backdrop-blur-xl shadow-[0_4px_32px_rgba(0,0,0,0.3)] border-b border-white/5'
            : 'bg-transparent'
        }`}
      >
        <div className="container">
          <div className="flex items-center justify-between h-18 py-3">
            {/* Logo */}
            <Link href="/">
              <div className="flex items-center gap-3 group">
                <div className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0">
                  <img
                    src="/manus-storage/aczenlogo_7000987d.png"
                    alt="ACZEN Logo"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="flex flex-col">
                  <span className="text-white font-bold text-lg leading-tight tracking-wide" style={{ fontFamily: "'Exo 2', sans-serif", fontWeight: 800 }}>
                    ACZEN
                  </span>
                  <span className="text-[#00AEEF] text-[10px] font-semibold tracking-[0.2em] uppercase leading-tight">
                    CO W.L.L
                  </span>
                </div>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) =>
                link.children ? (
                  <div key={link.label} className="relative">
                    <button
                      onMouseEnter={() => setServicesOpen(true)}
                      onMouseLeave={() => setServicesOpen(false)}
                      className={`flex items-center gap-1 px-4 py-2 rounded-md text-sm font-semibold transition-all duration-200 ${
                        isActive(link.href)
                          ? 'text-[#00AEEF]'
                          : 'text-white/80 hover:text-white'
                      }`}
                      style={{ fontFamily: "'Exo 2', sans-serif" }}
                    >
                      {link.label}
                      <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${servicesOpen ? 'rotate-180' : ''}`} />
                    </button>
                    <AnimatePresence>
                      {servicesOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8, scale: 0.96 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 8, scale: 0.96 }}
                          transition={{ duration: 0.15, ease: [0.23, 1, 0.32, 1] }}
                          onMouseEnter={() => setServicesOpen(true)}
                          onMouseLeave={() => setServicesOpen(false)}
                          className="absolute top-full left-0 mt-1 w-64 bg-[#0A0E2E]/98 backdrop-blur-xl border border-white/10 rounded-xl shadow-2xl overflow-hidden"
                        >
                          {link.children.map((child) => (
                            <Link key={child.href} href={child.href}>
                              <div className="px-4 py-3 text-sm text-white/80 hover:text-[#00AEEF] hover:bg-white/5 transition-all duration-150 font-medium border-b border-white/5 last:border-0"
                                style={{ fontFamily: "'Exo 2', sans-serif" }}>
                                {child.label}
                              </div>
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link key={link.href} href={link.href}>
                    <div
                      className={`px-4 py-2 rounded-md text-sm font-semibold transition-all duration-200 relative group ${
                        isActive(link.href)
                          ? 'text-[#00AEEF]'
                          : 'text-white/80 hover:text-white'
                      }`}
                      style={{ fontFamily: "'Exo 2', sans-serif" }}
                    >
                      {link.label}
                      <span className={`absolute bottom-0 left-4 right-4 h-0.5 bg-[#00AEEF] rounded-full transition-all duration-200 ${
                        isActive(link.href) ? 'opacity-100' : 'opacity-0 group-hover:opacity-50'
                      }`} />
                    </div>
                  </Link>
                )
              )}
            </nav>

            {/* CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <a href="tel:+97333500361" className="flex items-center gap-2 text-white/70 hover:text-[#00AEEF] text-sm font-medium transition-colors duration-200">
                <Phone className="w-4 h-4" />
                <span style={{ fontFamily: "'Exo 2', sans-serif" }}>+973 33500361</span>
              </a>
              <Link href="/contact">
                <button className="aczen-btn-primary px-5 py-2.5 rounded-lg text-sm">
                  Free Consultation
                </button>
              </Link>
            </div>

            {/* Mobile toggle */}
            <button
              className="lg:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
            className="fixed inset-0 z-40 bg-[#0A0E2E] pt-20 px-6 overflow-y-auto"
          >
            <nav className="flex flex-col gap-1">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.2 }}
                >
                  <Link href={link.href}>
                    <div className={`px-4 py-3.5 rounded-xl text-base font-semibold transition-all duration-200 ${
                      isActive(link.href)
                        ? 'text-[#00AEEF] bg-white/5'
                        : 'text-white/80 hover:text-white hover:bg-white/5'
                    }`}
                      style={{ fontFamily: "'Exo 2', sans-serif" }}
                    >
                      {link.label}
                    </div>
                  </Link>
                  {link.children && (
                    <div className="ml-4 mt-1 flex flex-col gap-1">
                      {link.children.map((child) => (
                        <Link key={child.href} href={child.href}>
                          <div className="px-4 py-2.5 rounded-lg text-sm text-white/60 hover:text-[#00AEEF] hover:bg-white/5 transition-all duration-150 font-medium"
                            style={{ fontFamily: "'Exo 2', sans-serif" }}>
                            {child.label}
                          </div>
                        </Link>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
            </nav>
            <div className="mt-8 flex flex-col gap-3">
              <a href="tel:+97333500361" className="flex items-center justify-center gap-2 text-white/70 hover:text-[#00AEEF] text-sm font-medium transition-colors py-3">
                <Phone className="w-4 h-4" />
                <span>+973 33500361</span>
              </a>
              <Link href="/contact">
                <button className="aczen-btn-primary w-full py-3.5 rounded-xl text-base">
                  Schedule Free Consultation
                </button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
