/* ACZEN Home Page - All Sections
 * Design: Architectural Depth (Neo-Brutalist Corporate + Glassmorphism)
 * Sections: Hero, About Preview, Services, Why Choose, Industries, Stats, Testimonials, CTA
 */
import { useEffect, useRef, useState } from 'react';
import { Link } from 'wouter';
import { motion, useInView } from 'framer-motion';
import MotionLogo from '@/components/MotionLogo';
import {
  ArrowRight, Shield, TrendingUp, Users, Award, CheckCircle,
  Calculator, BookOpen, BarChart3, Building2, Utensils, Heart,
  Cpu, Briefcase, ShoppingBag, Truck, Factory
} from 'lucide-react';

// ---- Animation Variants ----
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: 'easeOut' as const }
  }),
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

// ---- Animated Counter ----
function AnimatedCounter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);

  return <span ref={ref}>{count}{suffix}</span>;
}

// ---- Data ----
const services = [
  {
    icon: Shield,
    title: 'Tax Advisory Services',
    description: 'Expert VAT registration, filing, health checks, and GCC tax advisory to keep your business fully compliant with NBR regulations.',
    features: ['VAT Registration', 'VAT Return Filing', 'Tax Planning', 'NBR Compliance'],
    href: '/services#tax-advisory',
    color: '#00AEEF',
  },
  {
    icon: Calculator,
    title: 'Accounting & Bookkeeping',
    description: 'Comprehensive monthly accounting, financial reporting, and cloud accounting solutions tailored to your business needs.',
    features: ['Monthly Accounting', 'Financial Reporting', 'Cloud Accounting', 'Account Reconciliation'],
    href: '/services#accounting',
    color: '#2E3191',
  },
  {
    icon: TrendingUp,
    title: 'Management Consultancy',
    description: 'Strategic business planning, financial optimization, and corporate governance to drive sustainable growth.',
    features: ['Business Strategy', 'Financial Planning', 'Cost Optimization', 'Startup Advisory'],
    href: '/services#management',
    color: '#353D9E',
  },
];

const whyChoose = [
  { icon: Shield, title: '100% Client Focus', desc: 'Every solution is tailored specifically to your business goals and regulatory environment.' },
  { icon: Award, title: 'Professional Advisory', desc: 'Certified professionals with deep expertise in Bahrain and GCC tax and financial regulations.' },
  { icon: BookOpen, title: 'Tailored Solutions', desc: 'No one-size-fits-all. We design services that fit your industry, size, and growth stage.' },
  { icon: CheckCircle, title: 'Trusted Compliance', desc: 'Proven track record of maintaining full compliance for businesses across Bahrain.' },
  { icon: Users, title: 'Long-Term Partnership', desc: 'We invest in your success as a long-term partner, not just a service provider.' },
  { icon: BarChart3, title: 'Growth-Oriented', desc: 'Our advisory goes beyond compliance — we help you identify opportunities for growth.' },
];

const industries = [
  { icon: Truck, label: 'Trading & Distribution' },
  { icon: Building2, label: 'Construction' },
  { icon: Factory, label: 'Manufacturing' },
  { icon: ShoppingBag, label: 'Retail' },
  { icon: Utensils, label: 'Restaurants & Hospitality' },
  { icon: Heart, label: 'Healthcare' },
  { icon: Cpu, label: 'Technology' },
  { icon: Briefcase, label: 'Professional Services' },
  { icon: Users, label: 'Startups & SMEs' },
];

const stats = [
  { value: 250, suffix: '+', label: 'Clients Served' },
  { value: 100, suffix: '%', label: 'Client Focus' },
  { value: 10, suffix: '+', label: 'Industries Served' },
  { value: 3, suffix: '', label: 'Core Service Areas' },
];



export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* ===== HERO SECTION ===== */}
      <section
        className="relative min-h-screen flex items-center"
        style={{
          background: 'linear-gradient(135deg, #060918 0%, #0A0E2E 40%, #2E3191 100%)',
        }}
      >
        {/* Background image overlay */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `url(https://d2xsxph8kpxj0f.cloudfront.net/310519663727301363/3VnEvmMhrN3Xev67Fsgo7n/aczen-hero-bg-kjY4YRoPB5j8mFewP8UXMu.webp)`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#060918]/60 via-transparent to-[#060918]/80" />
        {/* Oversized background text */}
        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
          aria-hidden="true"
        >
          <span
            className="text-white font-black tracking-tight"
            style={{
              fontSize: 'clamp(80px, 20vw, 280px)',
              opacity: 0.03,
              fontFamily: "'Exo 2', sans-serif",
              fontWeight: 900,
              letterSpacing: '-0.04em',
            }}
          >
            ACZEN
          </span>
        </div>

        <div className="container relative z-10 pt-28 pb-20">
          <div className="max-w-4xl">
            {/* Label */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex items-center gap-3 mb-6"
            >
              <span className="h-px w-12 bg-[#00AEEF]" />
              <span className="aczen-section-label">Kingdom of Bahrain</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3, ease: [0.23, 1, 0.32, 1] }}
              className="text-white leading-tight mb-6"
              style={{
                fontFamily: "'Exo 2', sans-serif",
                fontWeight: 800,
                fontSize: 'clamp(36px, 5vw, 72px)',
                letterSpacing: '-0.02em',
              }}
            >
              Driving{' '}
              <span className="aczen-gradient-text">Compliance,</span>
              <br />
              Performance &{' '}
              <span className="aczen-gradient-text">Business Growth</span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45, ease: [0.23, 1, 0.32, 1] }}
              className="text-white/60 text-lg leading-relaxed mb-10 max-w-2xl"
              style={{ fontFamily: "'Exo 2', sans-serif", fontWeight: 300 }}
            >
              ACZEN helps businesses navigate tax regulations, strengthen financial management, and implement effective business strategies through professional Tax Advisory, Accounting & Bookkeeping, and Management Consultancy services across Bahrain.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-wrap items-center gap-4"
            >
              <Link href="/contact">
                <button className="aczen-btn-primary px-8 py-4 rounded-xl text-base flex items-center gap-2">
                  Schedule Free Consultation
                  <ArrowRight className="w-4 h-4" />
                </button>
              </Link>
              <Link href="/contact">
                <button className="aczen-btn-outline px-8 py-4 rounded-xl text-base">
                  Contact an Advisor
                </button>
              </Link>
            </motion.div>

            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="flex flex-wrap items-center gap-6 mt-12"
            >
              {['NBR Compliant', 'GCC Tax Experts', 'Bahrain Licensed'].map((badge) => (
                <div key={badge} className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#00AEEF]" />
                  <span className="text-white/50 text-sm" style={{ fontFamily: "'Exo 2', sans-serif" }}>{badge}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Bottom wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 80L1440 80L1440 20C1200 60 960 0 720 20C480 40 240 0 0 20L0 80Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* ===== ABOUT PREVIEW ===== */}
      <section className="py-24 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Image */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://d2xsxph8kpxj0f.cloudfront.net/310519663727301363/3VnEvmMhrN3Xev67Fsgo7n/aczen-accounting-clean-Yv2ZxeyAx9D97YLHrhpjev.webp"
                  alt="ACZEN Professional Office"
                  className="w-full h-[480px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0E2E]/60 to-transparent" />
              </div>

              {/* Accent corner */}
              <div className="absolute -top-4 -left-4 w-24 h-24 rounded-2xl bg-[#2E3191]/10 border-2 border-[#2E3191]/20" />
            </motion.div>

            {/* Content */}
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {/* Motion Logo */}
              <motion.div variants={fadeUp} className="mb-8 flex justify-center lg:justify-start">
                <div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-[#2E3191]/10 to-[#00AEEF]/10 p-4 border border-[#2E3191]/20 shadow-lg">
                  <MotionLogo width="100%" height="100%" />
                </div>
              </motion.div>

              <motion.div variants={fadeUp} className="flex items-center gap-3 mb-4">
                <span className="h-px w-10 bg-[#00AEEF]" />
                <span className="aczen-section-label">About ACZEN</span>
              </motion.div>
              <motion.h2
                variants={fadeUp}
                className="text-[#0A0E2E] mb-5"
                style={{
                  fontFamily: "'Exo 2', sans-serif",
                  fontWeight: 800,
                  fontSize: 'clamp(28px, 3.5vw, 44px)',
                  letterSpacing: '-0.02em',
                  lineHeight: 1.15,
                }}
              >
                Beyond Accounting —<br />
                <span style={{ color: '#2E3191' }}>Building Better Businesses</span>
              </motion.h2>
              <motion.p
                variants={fadeUp}
                className="text-gray-600 text-base leading-relaxed mb-6"
                style={{ fontFamily: "'Exo 2', sans-serif", fontWeight: 300 }}
              >
                ACZEN CO W.L.L is a Bahrain-based professional services firm delivering expert Tax Advisory, Accounting & Bookkeeping, and Management Consultancy services. We are committed to helping businesses achieve compliance, financial clarity, and sustainable growth.
              </motion.p>
              <motion.p
                variants={fadeUp}
                className="text-gray-600 text-base leading-relaxed mb-8"
                style={{ fontFamily: "'Exo 2', sans-serif", fontWeight: 300 }}
              >
                Our team of certified professionals brings deep expertise in Bahrain's regulatory landscape, GCC tax frameworks, and international business standards — ensuring your business is always ahead of compliance requirements.
              </motion.p>
              <motion.div variants={fadeUp} className="grid grid-cols-2 gap-4 mb-8">
                {[
                  { label: 'Mission', text: 'Deliver accurate, reliable, and growth-oriented financial services.' },
                  { label: 'Vision', text: 'Be Bahrain\'s most trusted professional services partner.' },
                ].map((item) => (
                  <div key={item.label} className="p-4 rounded-xl bg-gray-50 border border-gray-100">
                    <div className="text-[#00AEEF] font-bold text-xs uppercase tracking-wider mb-1" style={{ fontFamily: "'Exo 2', sans-serif" }}>{item.label}</div>
                    <div className="text-gray-700 text-sm leading-snug" style={{ fontFamily: "'Exo 2', sans-serif", fontWeight: 300 }}>{item.text}</div>
                  </div>
                ))}
              </motion.div>
              <motion.div variants={fadeUp}>
                <Link href="/about">
                  <button className="flex items-center gap-2 text-[#2E3191] font-semibold text-sm hover:text-[#00AEEF] transition-colors duration-200" style={{ fontFamily: "'Exo 2', sans-serif" }}>
                    Learn More About ACZEN
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== SERVICES OVERVIEW ===== */}
      <section
        className="py-24 relative"
        style={{ background: 'linear-gradient(180deg, #f8f9ff 0%, #ffffff 100%)' }}
      >
        <div className="container">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.div variants={fadeUp} className="flex items-center justify-center gap-3 mb-4">
              <span className="h-px w-10 bg-[#00AEEF]" />
              <span className="aczen-section-label">What We Do</span>
              <span className="h-px w-10 bg-[#00AEEF]" />
            </motion.div>
            <motion.h2
              variants={fadeUp}
              className="text-[#0A0E2E] mb-4"
              style={{
                fontFamily: "'Exo 2', sans-serif",
                fontWeight: 800,
                fontSize: 'clamp(28px, 3.5vw, 48px)',
                letterSpacing: '-0.02em',
              }}
            >
              Comprehensive Business Solutions
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="text-gray-500 max-w-2xl mx-auto text-base leading-relaxed"
              style={{ fontFamily: "'Exo 2', sans-serif", fontWeight: 300 }}
            >
              Three core service pillars designed to protect, strengthen, and grow your business in Bahrain and across the GCC.
            </motion.p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {services.map((service, i) => (
              <motion.div
                key={service.title}
                custom={i}
                variants={fadeUp}
                className="group relative bg-white rounded-2xl p-8 border border-gray-100 hover:border-[#00AEEF]/30 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden"
                whileHover={{ y: -6 }}
              >
                {/* Top accent line */}
                <div
                  className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl transition-all duration-300"
                  style={{ background: `linear-gradient(90deg, ${service.color}, #00AEEF)` }}
                />
                {/* Icon */}
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center mb-6"
                  style={{ background: `${service.color}15` }}
                >
                  <service.icon className="w-7 h-7" style={{ color: service.color }} />
                </div>
                <h3
                  className="text-[#0A0E2E] font-bold text-xl mb-3 group-hover:text-[#2E3191] transition-colors"
                  style={{ fontFamily: "'Exo 2', sans-serif" }}
                >
                  {service.title}
                </h3>
                <p
                  className="text-gray-500 text-sm leading-relaxed mb-6"
                  style={{ fontFamily: "'Exo 2', sans-serif", fontWeight: 300 }}
                >
                  {service.description}
                </p>
                <ul className="flex flex-col gap-2 mb-6">
                  {service.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-gray-600" style={{ fontFamily: "'Exo 2', sans-serif" }}>
                      <CheckCircle className="w-3.5 h-3.5 flex-shrink-0" style={{ color: service.color }} />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href={service.href}>
                  <div className="flex items-center gap-2 text-sm font-semibold transition-colors duration-200"
                    style={{ color: service.color, fontFamily: "'Exo 2', sans-serif" }}>
                    Explore Service
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===== WHY CHOOSE ACZEN ===== */}
      <section
        className="py-24 relative overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #060918 0%, #0A0E2E 50%, #2E3191 100%)',
          backgroundImage: `url(https://d2xsxph8kpxj0f.cloudfront.net/310519663727301363/3VnEvmMhrN3Xev67Fsgo7n/aczen-services-bg-MYaY9JXJ5CHcVd6AJJ6kk3.webp)`,
          backgroundSize: 'cover',
          backgroundBlendMode: 'overlay',
        }}
      >
        <div className="absolute inset-0 bg-[#0A0E2E]/85" />
        {/* Oversized text */}
        <div className="absolute inset-0 flex items-center justify-end pointer-events-none select-none overflow-hidden" aria-hidden="true">
          <span className="text-white font-black" style={{ fontSize: '20vw', opacity: 0.03, fontFamily: "'Exo 2', sans-serif", fontWeight: 900 }}>WHY</span>
        </div>

        <div className="container relative z-10">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.div variants={fadeUp} className="flex items-center justify-center gap-3 mb-4">
              <span className="h-px w-10 bg-[#00AEEF]" />
              <span className="aczen-section-label">Our Advantage</span>
              <span className="h-px w-10 bg-[#00AEEF]" />
            </motion.div>
            <motion.h2
              variants={fadeUp}
              className="text-white mb-4"
              style={{
                fontFamily: "'Exo 2', sans-serif",
                fontWeight: 800,
                fontSize: 'clamp(28px, 3.5vw, 48px)',
                letterSpacing: '-0.02em',
              }}
            >
              Why Businesses Choose ACZEN
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="text-white/50 max-w-2xl mx-auto text-base"
              style={{ fontFamily: "'Exo 2', sans-serif", fontWeight: 300 }}
            >
              We combine deep local expertise with international standards to deliver results that matter.
            </motion.p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {whyChoose.map((item, i) => (
              <motion.div
                key={item.title}
                custom={i}
                variants={fadeUp}
                className="aczen-glass-card rounded-2xl p-6 hover:bg-white/10 transition-all duration-300 group"
                whileHover={{ y: -4 }}
              >
                <div className="w-12 h-12 rounded-xl bg-[#00AEEF]/15 border border-[#00AEEF]/20 flex items-center justify-center mb-4 group-hover:bg-[#00AEEF]/25 transition-all">
                  <item.icon className="w-6 h-6 text-[#00AEEF]" />
                </div>
                <h3 className="text-white font-bold text-lg mb-2" style={{ fontFamily: "'Exo 2', sans-serif" }}>{item.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed" style={{ fontFamily: "'Exo 2', sans-serif", fontWeight: 300 }}>{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===== INDUSTRIES ===== */}
      <section className="py-24 bg-white">
        <div className="container">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <motion.div variants={fadeUp} className="flex items-center justify-center gap-3 mb-4">
              <span className="h-px w-10 bg-[#00AEEF]" />
              <span className="aczen-section-label">Sectors We Serve</span>
              <span className="h-px w-10 bg-[#00AEEF]" />
            </motion.div>
            <motion.h2
              variants={fadeUp}
              className="text-[#0A0E2E]"
              style={{
                fontFamily: "'Exo 2', sans-serif",
                fontWeight: 800,
                fontSize: 'clamp(28px, 3.5vw, 48px)',
                letterSpacing: '-0.02em',
              }}
            >
              Industries We Serve
            </motion.h2>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4"
          >
            {industries.map((ind, i) => (
              <motion.div
                key={ind.label}
                custom={i}
                variants={fadeUp}
                className="group flex flex-col items-center gap-3 p-5 rounded-2xl border border-gray-100 hover:border-[#2E3191]/30 hover:bg-[#f0f2ff] transition-all duration-300 cursor-default"
                whileHover={{ y: -4, scale: 1.02 }}
              >
                <div className="w-12 h-12 rounded-xl bg-[#2E3191]/8 flex items-center justify-center group-hover:bg-[#2E3191]/15 transition-all">
                  <ind.icon className="w-6 h-6 text-[#2E3191] group-hover:text-[#00AEEF] transition-colors" />
                </div>
                <span className="text-gray-700 text-xs font-semibold text-center leading-tight" style={{ fontFamily: "'Exo 2', sans-serif" }}>{ind.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===== STATISTICS ===== */}
      <section
        className="py-20 relative"
        style={{ background: 'linear-gradient(135deg, #2E3191 0%, #353D9E 50%, #00AEEF 100%)' }}
      >
        <div className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
            backgroundSize: '40px 40px',
          }}
        />
        <div className="container relative z-10">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                custom={i}
                variants={fadeUp}
                className="text-center"
              >
                <div
                  className="text-white font-black mb-2"
                  style={{
                    fontFamily: "'Exo 2', sans-serif",
                    fontSize: 'clamp(40px, 5vw, 72px)',
                    lineHeight: 1,
                    letterSpacing: '-0.03em',
                  }}
                >
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-white/70 text-sm font-semibold tracking-wide uppercase" style={{ fontFamily: "'Exo 2', sans-serif" }}>
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>



      {/* ===== FINAL CTA ===== */}
      <section
        className="py-24 relative overflow-hidden"
        style={{
          backgroundImage: `url(https://d2xsxph8kpxj0f.cloudfront.net/310519663727301363/3VnEvmMhrN3Xev67Fsgo7n/aczen-cta-bg-JdqozXFCUdEMkDmASQ3sCu.webp)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-[#060918]/80" />
        <div className="container relative z-10 text-center">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div variants={fadeUp} className="flex items-center justify-center gap-3 mb-4">
              <span className="h-px w-10 bg-[#00AEEF]" />
              <span className="aczen-section-label">Get Started</span>
              <span className="h-px w-10 bg-[#00AEEF]" />
            </motion.div>
            <motion.h2
              variants={fadeUp}
              className="text-white mb-5"
              style={{
                fontFamily: "'Exo 2', sans-serif",
                fontWeight: 800,
                fontSize: 'clamp(28px, 4vw, 56px)',
                letterSpacing: '-0.02em',
              }}
            >
              Ready to Strengthen Your Business?
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="text-white/60 max-w-2xl mx-auto text-base leading-relaxed mb-10"
              style={{ fontFamily: "'Exo 2', sans-serif", fontWeight: 300 }}
            >
              Partner with ACZEN for expert tax advisory, accounting, and management consultancy services designed to help your business grow with confidence.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap items-center justify-center gap-4">
              <Link href="/contact">
                <button className="aczen-btn-primary px-10 py-4 rounded-xl text-base flex items-center gap-2">
                  Schedule Free Consultation
                  <ArrowRight className="w-4 h-4" />
                </button>
              </Link>
              <a href="tel:+97333500361">
                <button className="aczen-btn-outline px-10 py-4 rounded-xl text-base">
                  Call +973 33500361
                </button>
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
