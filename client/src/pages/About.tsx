/* ACZEN About Page
 * Design: Architectural Depth - light sections with navy accents
 */
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { ArrowRight, Target, Eye, Heart, Shield, Award, Users, CheckCircle, TrendingUp, BookOpen } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: 'easeOut' as const }
  }),
};
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };

const values = [
  { icon: Shield, title: 'Trust', desc: 'We build lasting relationships grounded in transparency, honesty, and reliability.' },
  { icon: CheckCircle, title: 'Accuracy', desc: 'Precision in every report, filing, and advisory engagement we deliver.' },
  { icon: Award, title: 'Professionalism', desc: 'International standards applied with local expertise and cultural understanding.' },
  { icon: TrendingUp, title: 'Growth', desc: 'We are invested in your long-term success, not just short-term compliance.' },
  { icon: BookOpen, title: 'Innovation', desc: 'Leveraging modern tools and cloud solutions to streamline your finances.' },
  { icon: Users, title: 'Long-Term Partnership', desc: 'Your success is our success — we grow together as trusted advisors.' },
];

const team = [
  { name: 'Senior Tax Advisor', role: 'VAT & GCC Tax Specialist', initial: 'T' },
  { name: 'Chief Accountant', role: 'Financial Reporting & Cloud Accounting', initial: 'A' },
  { name: 'Management Consultant', role: 'Business Strategy & Growth', initial: 'M' },
];

export default function About() {
  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section
        className="relative pt-32 pb-20"
        style={{ background: 'linear-gradient(135deg, #060918 0%, #0A0E2E 60%, #2E3191 100%)' }}
      >
        <div className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(0,174,239,0.3) 1px, transparent 0)',
            backgroundSize: '40px 40px',
          }}
        />
        <div className="container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-10 bg-[#00AEEF]" />
              <span className="aczen-section-label">About Us</span>
            </div>
            <h1
              className="text-white mb-5"
              style={{
                fontFamily: "'Exo 2', sans-serif",
                fontWeight: 800,
                fontSize: 'clamp(32px, 5vw, 64px)',
                letterSpacing: '-0.02em',
                lineHeight: 1.1,
              }}
            >
              About <span className="aczen-gradient-text">ACZEN</span>
            </h1>
            <p
              className="text-white/60 text-lg leading-relaxed"
              style={{ fontFamily: "'Exo 2', sans-serif", fontWeight: 300 }}
            >
              A Bahrain-based professional services firm committed to delivering expert Tax Advisory, Accounting & Bookkeeping, and Management Consultancy services with precision and integrity.
            </p>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 60L1440 60L1440 15C1200 45 960 0 720 15C480 30 240 0 0 15L0 60Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-24 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <motion.div variants={fadeUp} className="flex items-center gap-3 mb-4">
                <span className="h-px w-10 bg-[#00AEEF]" />
                <span className="aczen-section-label">Company Overview</span>
              </motion.div>
              <motion.h2
                variants={fadeUp}
                className="text-[#0A0E2E] mb-5"
                style={{
                  fontFamily: "'Exo 2', sans-serif",
                  fontWeight: 800,
                  fontSize: 'clamp(26px, 3vw, 40px)',
                  letterSpacing: '-0.02em',
                  lineHeight: 1.2,
                }}
              >
                Beyond Accounting — Building Better Businesses
              </motion.h2>
              <motion.p variants={fadeUp} className="text-gray-600 text-base leading-relaxed mb-4" style={{ fontFamily: "'Exo 2', sans-serif", fontWeight: 300 }}>
                ACZEN CO W.L.L is a registered professional services firm in the Kingdom of Bahrain, specializing in Tax Advisory Services, Accounting & Bookkeeping, and Management Consultancy. We serve businesses of all sizes — from ambitious startups to established enterprises.
              </motion.p>
              <motion.p variants={fadeUp} className="text-gray-600 text-base leading-relaxed mb-8" style={{ fontFamily: "'Exo 2', sans-serif", fontWeight: 300 }}>
                Our team of certified professionals brings deep expertise in Bahrain's regulatory landscape, GCC tax frameworks, and international business standards. We are committed to delivering accurate, reliable, and growth-oriented financial services that position your business for long-term success.
              </motion.p>
              <motion.div variants={fadeUp}>
                <Link href="/contact">
                  <button className="aczen-btn-primary px-7 py-3.5 rounded-xl text-sm flex items-center gap-2">
                    Work With Us <ArrowRight className="w-4 h-4" />
                  </button>
                </Link>
              </motion.div>
            </motion.div>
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
                  alt="ACZEN Office"
                  className="w-full h-[400px] object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission, Vision */}
      <section className="py-20" style={{ background: 'linear-gradient(180deg, #f8f9ff 0%, #ffffff 100%)' }}>
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              { icon: Target, title: 'Our Mission', color: '#2E3191', text: 'To deliver accurate, reliable, and growth-oriented financial services that empower businesses to achieve compliance, financial clarity, and sustainable growth in Bahrain and across the GCC.' },
              { icon: Eye, title: 'Our Vision', color: '#00AEEF', text: 'To be the most trusted and respected professional services partner for businesses in Bahrain — known for our expertise, integrity, and commitment to client success.' },
            ].map((item) => (
              <motion.div
                key={item.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-lg hover:border-[#2E3191]/20 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5" style={{ background: `${item.color}15` }}>
                  <item.icon className="w-6 h-6" style={{ color: item.color }} />
                </div>
                <h3 className="text-[#0A0E2E] font-bold text-xl mb-3" style={{ fontFamily: "'Exo 2', sans-serif" }}>{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed" style={{ fontFamily: "'Exo 2', sans-serif", fontWeight: 300 }}>{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section
        className="py-24 relative"
        style={{ background: 'linear-gradient(135deg, #060918 0%, #0A0E2E 60%, #2E3191 100%)' }}
      >
        <div className="container relative z-10">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <motion.div variants={fadeUp} className="flex items-center justify-center gap-3 mb-4">
              <span className="h-px w-10 bg-[#00AEEF]" />
              <span className="aczen-section-label">What We Stand For</span>
              <span className="h-px w-10 bg-[#00AEEF]" />
            </motion.div>
            <motion.h2 variants={fadeUp} className="text-white" style={{ fontFamily: "'Exo 2', sans-serif", fontWeight: 800, fontSize: 'clamp(28px, 3.5vw, 48px)', letterSpacing: '-0.02em' }}>
              Our Core Values
            </motion.h2>
          </motion.div>
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {values.map((v, i) => (
              <motion.div key={v.title} custom={i} variants={fadeUp} className="aczen-glass-card rounded-2xl p-6 hover:bg-white/10 transition-all duration-300">
                <div className="w-12 h-12 rounded-xl bg-[#00AEEF]/15 border border-[#00AEEF]/20 flex items-center justify-center mb-4">
                  <v.icon className="w-6 h-6 text-[#00AEEF]" />
                </div>
                <h3 className="text-white font-bold text-lg mb-2" style={{ fontFamily: "'Exo 2', sans-serif" }}>{v.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed" style={{ fontFamily: "'Exo 2', sans-serif", fontWeight: 300 }}>{v.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white">
        <div className="container text-center">
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <motion.h2 variants={fadeUp} className="text-[#0A0E2E] mb-4" style={{ fontFamily: "'Exo 2', sans-serif", fontWeight: 800, fontSize: 'clamp(24px, 3vw, 40px)', letterSpacing: '-0.02em' }}>
              Ready to Work with ACZEN?
            </motion.h2>
            <motion.p variants={fadeUp} className="text-gray-500 mb-8 max-w-xl mx-auto" style={{ fontFamily: "'Exo 2', sans-serif", fontWeight: 300 }}>
              Schedule a free consultation and discover how we can help your business thrive.
            </motion.p>
            <motion.div variants={fadeUp}>
              <Link href="/contact">
                <button className="aczen-btn-primary px-10 py-4 rounded-xl text-base flex items-center gap-2 mx-auto">
                  Schedule Free Consultation <ArrowRight className="w-4 h-4" />
                </button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
