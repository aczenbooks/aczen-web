/* ACZEN Services Page
 * Three service pillars: Tax Advisory, Accounting & Bookkeeping, Management Consultancy
 */
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { ArrowRight, CheckCircle, Shield, Calculator, TrendingUp } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: 'easeOut' as const }
  }),
};
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };

const services = [
  {
    id: 'tax-advisory',
    icon: Shield,
    title: 'Tax Advisory Services',
    tagline: 'Stay Compliant. Stay Confident.',
    description: 'Our Tax Advisory team provides comprehensive VAT and tax compliance services to ensure your business meets all National Bureau for Revenue (NBR) requirements. From initial VAT registration to ongoing compliance reviews, we handle every aspect of your tax obligations.',
    color: '#00AEEF',
    services: [
      { name: 'VAT Registration', desc: 'Complete assistance with VAT registration process with the NBR.' },
      { name: 'VAT Return Filing', desc: 'Accurate and timely preparation and submission of VAT returns.' },
      { name: 'VAT Health Checks', desc: 'Comprehensive review of your VAT compliance position.' },
      { name: 'Tax Planning', desc: 'Strategic tax planning to minimize liability and optimize structure.' },
      { name: 'Tax Compliance Reviews', desc: 'Periodic reviews to ensure ongoing compliance with regulations.' },
      { name: 'GCC Tax Advisory', desc: 'Expert guidance on GCC-wide tax frameworks and cross-border transactions.' },
      { name: 'NBR Compliance Support', desc: 'Dedicated support for all NBR-related queries and correspondence.' },
    ],
  },
  {
    id: 'accounting',
    icon: Calculator,
    title: 'Accounting & Bookkeeping',
    tagline: 'Clarity in Every Number.',
    description: 'Our Accounting & Bookkeeping services provide the financial foundation your business needs to make informed decisions. We deliver accurate, timely, and insightful financial information through modern cloud-based solutions.',
    color: '#2E3191',
    services: [
      { name: 'Monthly Accounting', desc: 'Regular monthly accounting to keep your books accurate and up-to-date.' },
      { name: 'Bookkeeping Services', desc: 'Systematic recording of all financial transactions.' },
      { name: 'Financial Reporting', desc: 'Comprehensive financial statements and reports for stakeholders.' },
      { name: 'Management Reporting', desc: 'Insightful management reports to support business decisions.' },
      { name: 'Cloud Accounting', desc: 'Modern cloud-based accounting solutions for real-time visibility.' },
      { name: 'Account Reconciliation', desc: 'Thorough reconciliation of all accounts to ensure accuracy.' },
    ],
  },
  {
    id: 'management',
    icon: TrendingUp,
    title: 'Management Consultancy',
    tagline: 'Strategy That Drives Growth.',
    description: 'Our Management Consultancy services help businesses navigate complex challenges, optimize operations, and achieve strategic objectives. We bring analytical rigor and practical expertise to every engagement.',
    color: '#353D9E',
    services: [
      { name: 'Business Strategy', desc: 'Developing clear, actionable strategies for sustainable growth.' },
      { name: 'Financial Planning', desc: 'Comprehensive financial planning aligned with business goals.' },
      { name: 'Budgeting', desc: 'Detailed budgeting frameworks to control costs and plan growth.' },
      { name: 'Cost Optimization', desc: 'Identifying and implementing cost reduction opportunities.' },
      { name: 'Business Process Improvement', desc: 'Streamlining operations for greater efficiency and productivity.' },
      { name: 'Corporate Governance', desc: 'Establishing robust governance frameworks and policies.' },
      { name: 'Startup Advisory', desc: 'Specialized guidance for startups navigating early-stage challenges.' },
      { name: 'Performance Analysis', desc: 'Data-driven analysis of business performance and KPIs.' },
    ],
  },
];

export default function Services() {
  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section
        className="relative pt-32 pb-20"
        style={{ background: 'linear-gradient(135deg, #060918 0%, #0A0E2E 60%, #2E3191 100%)' }}
      >
        <div className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url(https://d2xsxph8kpxj0f.cloudfront.net/310519663727301363/3VnEvmMhrN3Xev67Fsgo7n/aczen-services-bg-MYaY9JXJ5CHcVd6AJJ6kk3.webp)`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 bg-[#0A0E2E]/70" />
        <div className="container relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-10 bg-[#00AEEF]" />
              <span className="aczen-section-label">What We Offer</span>
            </div>
            <h1 className="text-white mb-5" style={{ fontFamily: "'Exo 2', sans-serif", fontWeight: 800, fontSize: 'clamp(32px, 5vw, 64px)', letterSpacing: '-0.02em', lineHeight: 1.1 }}>
              Our <span className="aczen-gradient-text">Services</span>
            </h1>
            <p className="text-white/60 text-lg leading-relaxed" style={{ fontFamily: "'Exo 2', sans-serif", fontWeight: 300 }}>
              Comprehensive professional services designed to protect your business, strengthen your finances, and drive sustainable growth.
            </p>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 60L1440 60L1440 15C1200 45 960 0 720 15C480 30 240 0 0 15L0 60Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* Services */}
      {services.map((service, idx) => (
        <section
          key={service.id}
          id={service.id}
          className="py-24"
          style={{ background: idx % 2 === 0 ? 'white' : 'linear-gradient(180deg, #f8f9ff 0%, #ffffff 100%)' }}
        >
          <div className="container">
            <div className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-start ${idx % 2 !== 0 ? 'lg:grid-flow-col-dense' : ''}`}>
              <motion.div
                variants={stagger}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className={idx % 2 !== 0 ? 'lg:col-start-2' : ''}
              >
                <motion.div variants={fadeUp} className="flex items-center gap-3 mb-4">
                  <span className="h-px w-10" style={{ background: service.color }} />
                  <span className="aczen-section-label">{service.tagline}</span>
                </motion.div>
                <motion.div variants={fadeUp} className="flex items-center gap-4 mb-5">
                  <div className="w-14 h-14 rounded-xl flex items-center justify-center" style={{ background: `${service.color}15` }}>
                    <service.icon className="w-7 h-7" style={{ color: service.color }} />
                  </div>
                  <h2 className="text-[#0A0E2E]" style={{ fontFamily: "'Exo 2', sans-serif", fontWeight: 800, fontSize: 'clamp(24px, 3vw, 40px)', letterSpacing: '-0.02em' }}>
                    {service.title}
                  </h2>
                </motion.div>
                <motion.p variants={fadeUp} className="text-gray-600 text-base leading-relaxed mb-8" style={{ fontFamily: "'Exo 2', sans-serif", fontWeight: 300 }}>
                  {service.description}
                </motion.p>
                <motion.div variants={fadeUp}>
                  <Link href="/contact">
                    <button className="aczen-btn-primary px-7 py-3.5 rounded-xl text-sm flex items-center gap-2">
                      Get Started <ArrowRight className="w-4 h-4" />
                    </button>
                  </Link>
                </motion.div>
              </motion.div>

              <motion.div
                variants={stagger}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className={`grid grid-cols-1 gap-3 ${idx % 2 !== 0 ? 'lg:col-start-1' : ''}`}
              >
                {service.services.map((s, i) => (
                  <motion.div
                    key={s.name}
                    custom={i}
                    variants={fadeUp}
                    className="flex items-start gap-4 p-4 rounded-xl border border-gray-100 hover:border-[#00AEEF]/30 hover:bg-[#f0f8ff] transition-all duration-200 group"
                  >
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: `${service.color}15` }}>
                      <CheckCircle className="w-4 h-4" style={{ color: service.color }} />
                    </div>
                    <div>
                      <div className="text-[#0A0E2E] font-semibold text-sm mb-0.5" style={{ fontFamily: "'Exo 2', sans-serif" }}>{s.name}</div>
                      <div className="text-gray-500 text-xs leading-relaxed" style={{ fontFamily: "'Exo 2', sans-serif", fontWeight: 300 }}>{s.desc}</div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="py-20" style={{ background: 'linear-gradient(135deg, #2E3191 0%, #353D9E 50%, #00AEEF 100%)' }}>
        <div className="container text-center">
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <motion.h2 variants={fadeUp} className="text-white mb-4" style={{ fontFamily: "'Exo 2', sans-serif", fontWeight: 800, fontSize: 'clamp(24px, 3vw, 40px)', letterSpacing: '-0.02em' }}>
              Not Sure Which Service You Need?
            </motion.h2>
            <motion.p variants={fadeUp} className="text-white/70 mb-8 max-w-xl mx-auto" style={{ fontFamily: "'Exo 2', sans-serif", fontWeight: 300 }}>
              Schedule a free consultation and our experts will assess your needs and recommend the right solution.
            </motion.p>
            <motion.div variants={fadeUp}>
              <Link href="/contact">
                <button className="bg-white text-[#2E3191] font-bold px-10 py-4 rounded-xl text-base hover:bg-[#00AEEF] hover:text-white transition-all duration-200 flex items-center gap-2 mx-auto" style={{ fontFamily: "'Exo 2', sans-serif" }}>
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
