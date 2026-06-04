/* ACZEN Industries Page */
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { ArrowRight, Truck, Building2, Factory, ShoppingBag, Utensils, Heart, Cpu, Briefcase, Users } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: 'easeOut' as const }
  }),
};
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };

const industries = [
  {
    icon: Truck,
    title: 'Trading & Distribution',
    desc: 'Comprehensive tax and accounting solutions for trading companies navigating complex supply chains and cross-border VAT implications.',
    services: ['VAT on imports/exports', 'Inventory accounting', 'Trade finance advisory'],
  },
  {
    icon: Building2,
    title: 'Construction',
    desc: 'Specialized financial management for construction firms dealing with project-based accounting, progress billing, and contractor compliance.',
    services: ['Project cost accounting', 'Progress billing', 'Subcontractor compliance'],
  },
  {
    icon: Factory,
    title: 'Manufacturing',
    desc: 'Tailored solutions for manufacturers managing production costs, raw material accounting, and industrial VAT frameworks.',
    services: ['Cost of goods sold analysis', 'Production accounting', 'Industrial VAT advisory'],
  },
  {
    icon: ShoppingBag,
    title: 'Retail',
    desc: 'Point-of-sale accounting integration, retail VAT compliance, and inventory management for single and multi-location retailers.',
    services: ['POS accounting integration', 'Retail VAT compliance', 'Inventory management'],
  },
  {
    icon: Utensils,
    title: 'Restaurants & Hospitality',
    desc: 'Specialized F&B and hospitality accounting covering service charges, food VAT categories, and hospitality industry benchmarks.',
    services: ['F&B cost control', 'Service charge accounting', 'Hospitality benchmarking'],
  },
  {
    icon: Heart,
    title: 'Healthcare',
    desc: 'Healthcare-specific financial management covering medical VAT exemptions, insurance billing, and regulatory compliance.',
    services: ['Medical VAT exemptions', 'Insurance billing', 'Healthcare compliance'],
  },
  {
    icon: Cpu,
    title: 'Technology',
    desc: 'Tech company accounting for SaaS revenue recognition, R&D cost capitalization, and digital services VAT treatment.',
    services: ['SaaS revenue recognition', 'R&D capitalization', 'Digital VAT advisory'],
  },
  {
    icon: Briefcase,
    title: 'Professional Services',
    desc: 'Financial management for law firms, consultancies, and professional service providers with time-based billing and project accounting.',
    services: ['Time-based billing', 'Project accounting', 'Professional VAT compliance'],
  },
  {
    icon: Users,
    title: 'Startups & SMEs',
    desc: 'Startup-friendly advisory covering company formation, initial compliance setup, and scalable financial systems for growing businesses.',
    services: ['Company formation support', 'Initial compliance setup', 'Scalable financial systems'],
  },
];

export default function Industries() {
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
              <span className="aczen-section-label">Sectors We Serve</span>
            </div>
            <h1 className="text-white mb-5" style={{ fontFamily: "'Exo 2', sans-serif", fontWeight: 800, fontSize: 'clamp(32px, 5vw, 64px)', letterSpacing: '-0.02em', lineHeight: 1.1 }}>
              Industries We <span className="aczen-gradient-text">Serve</span>
            </h1>
            <p className="text-white/60 text-lg leading-relaxed" style={{ fontFamily: "'Exo 2', sans-serif", fontWeight: 300 }}>
              Deep sector expertise across Bahrain's key industries, delivering tailored financial and advisory solutions.
            </p>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 60L1440 60L1440 15C1200 45 960 0 720 15C480 30 240 0 0 15L0 60Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="py-24 bg-white">
        <div className="container">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {industries.map((ind, i) => (
              <motion.div
                key={ind.title}
                custom={i}
                variants={fadeUp}
                className="group bg-white rounded-2xl p-7 border border-gray-100 hover:border-[#2E3191]/30 hover:shadow-xl transition-all duration-300"
                whileHover={{ y: -6 }}
              >
                <div className="w-14 h-14 rounded-xl bg-[#2E3191]/8 flex items-center justify-center mb-5 group-hover:bg-[#2E3191]/15 transition-all">
                  <ind.icon className="w-7 h-7 text-[#2E3191] group-hover:text-[#00AEEF] transition-colors" />
                </div>
                <h3 className="text-[#0A0E2E] font-bold text-xl mb-3" style={{ fontFamily: "'Exo 2', sans-serif" }}>{ind.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-5" style={{ fontFamily: "'Exo 2', sans-serif", fontWeight: 300 }}>{ind.desc}</p>
                <ul className="flex flex-col gap-1.5">
                  {ind.services.map((s) => (
                    <li key={s} className="flex items-center gap-2 text-xs text-gray-600" style={{ fontFamily: "'Exo 2', sans-serif" }}>
                      <span className="w-1.5 h-1.5 rounded-full bg-[#00AEEF] flex-shrink-0" />
                      {s}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20" style={{ background: 'linear-gradient(135deg, #060918 0%, #0A0E2E 60%, #2E3191 100%)' }}>
        <div className="container text-center">
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <motion.h2 variants={fadeUp} className="text-white mb-4" style={{ fontFamily: "'Exo 2', sans-serif", fontWeight: 800, fontSize: 'clamp(24px, 3vw, 40px)', letterSpacing: '-0.02em' }}>
              Your Industry, Our Expertise
            </motion.h2>
            <motion.p variants={fadeUp} className="text-white/60 mb-8 max-w-xl mx-auto" style={{ fontFamily: "'Exo 2', sans-serif", fontWeight: 300 }}>
              Contact us to discuss how ACZEN can support your specific industry requirements.
            </motion.p>
            <motion.div variants={fadeUp}>
              <Link href="/contact">
                <button className="aczen-btn-primary px-10 py-4 rounded-xl text-base flex items-center gap-2 mx-auto">
                  Discuss Your Needs <ArrowRight className="w-4 h-4" />
                </button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
