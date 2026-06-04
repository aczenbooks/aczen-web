/* ACZEN Resources Page - Blog, VAT Updates, FAQ */
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { ArrowRight, BookOpen, FileText, HelpCircle, Calendar, ChevronDown } from 'lucide-react';
import { useState } from 'react';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: 'easeOut' as const }
  }),
};
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };

const articles = [
  {
    category: 'Bahrain VAT Updates',
    title: 'Understanding Bahrain VAT: A Complete Guide for Businesses in 2026',
    excerpt: 'A comprehensive overview of Bahrain\'s VAT framework, registration thresholds, filing deadlines, and compliance requirements for businesses of all sizes.',
    date: 'May 2026',
    readTime: '8 min read',
    icon: FileText,
    color: '#00AEEF',
  },
  {
    category: 'Tax Advisory',
    title: 'GCC VAT Harmonization: What Bahrain Businesses Need to Know',
    excerpt: 'As GCC countries align their VAT frameworks, Bahrain businesses engaged in cross-border transactions must understand the implications for their compliance obligations.',
    date: 'April 2026',
    readTime: '6 min read',
    icon: BookOpen,
    color: '#2E3191',
  },
  {
    category: 'Business Growth',
    title: '5 Financial Strategies to Scale Your Bahrain SME in 2026',
    excerpt: 'Practical financial strategies for SME owners looking to accelerate growth while maintaining strong compliance and financial health.',
    date: 'March 2026',
    readTime: '5 min read',
    icon: ArrowRight,
    color: '#353D9E',
  },
  {
    category: 'Bahrain VAT Updates',
    title: 'NBR Compliance Checklist: Are You Prepared for a VAT Audit?',
    excerpt: 'A practical checklist to help businesses assess their VAT compliance position and prepare for potential NBR audit inquiries.',
    date: 'February 2026',
    readTime: '7 min read',
    icon: FileText,
    color: '#00AEEF',
  },
  {
    category: 'Business Growth',
    title: 'Cloud Accounting for Bahrain Businesses: Benefits and Best Practices',
    excerpt: 'How cloud-based accounting solutions can transform financial management for Bahrain businesses, improving efficiency and real-time visibility.',
    date: 'January 2026',
    readTime: '4 min read',
    icon: BookOpen,
    color: '#2E3191',
  },
  {
    category: 'Tax Advisory',
    title: 'Startup Financial Planning: Building a Solid Foundation from Day One',
    excerpt: 'Essential financial planning steps for Bahrain startups, from company formation and initial compliance setup to building scalable financial systems.',
    date: 'December 2025',
    readTime: '6 min read',
    icon: ArrowRight,
    color: '#353D9E',
  },
];

const faqs = [
  {
    q: 'Does my business need to register for VAT in Bahrain?',
    a: 'Businesses with annual taxable supplies exceeding BHD 37,500 are required to register for VAT. Voluntary registration is available for businesses with supplies above BHD 18,750. ACZEN can assess your specific situation and guide you through the registration process.',
  },
  {
    q: 'How often do I need to file VAT returns in Bahrain?',
    a: 'VAT returns in Bahrain are typically filed on a quarterly basis. However, the NBR may assign different filing periods based on your business size and turnover. ACZEN handles all aspects of VAT return preparation and submission.',
  },
  {
    q: 'What is the standard VAT rate in Bahrain?',
    a: 'The standard VAT rate in Bahrain is 10%, effective from January 2022. Certain goods and services may be zero-rated or exempt. Our tax advisors can help you determine the correct VAT treatment for your specific products and services.',
  },
  {
    q: 'What accounting records must I maintain for VAT purposes?',
    a: 'Businesses must maintain detailed records including tax invoices, credit notes, import/export documents, and accounting records for a minimum of 5 years. ACZEN\'s bookkeeping services ensure your records are always compliant and audit-ready.',
  },
  {
    q: 'Can ACZEN help with NBR correspondence and queries?',
    a: 'Yes, ACZEN provides comprehensive NBR compliance support, including handling all correspondence, responding to queries, and representing your business in any NBR-related matters.',
  },
  {
    q: 'What industries does ACZEN serve?',
    a: 'ACZEN serves businesses across all major sectors in Bahrain, including Trading & Distribution, Construction, Manufacturing, Retail, Restaurants & Hospitality, Healthcare, Technology, Professional Services, and Startups & SMEs.',
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-gray-100 rounded-xl overflow-hidden">
      <button
        className="w-full flex items-center justify-between gap-4 p-5 text-left hover:bg-gray-50 transition-colors"
        onClick={() => setOpen(!open)}
      >
        <span className="text-[#0A0E2E] font-semibold text-sm" style={{ fontFamily: "'Exo 2', sans-serif" }}>{q}</span>
        <ChevronDown className={`w-5 h-5 text-[#00AEEF] flex-shrink-0 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="px-5 pb-5">
          <p className="text-gray-600 text-sm leading-relaxed" style={{ fontFamily: "'Exo 2', sans-serif", fontWeight: 300 }}>{a}</p>
        </div>
      )}
    </div>
  );
}

export default function Resources() {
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
              <span className="aczen-section-label">Knowledge Hub</span>
            </div>
            <h1 className="text-white mb-5" style={{ fontFamily: "'Exo 2', sans-serif", fontWeight: 800, fontSize: 'clamp(32px, 5vw, 64px)', letterSpacing: '-0.02em', lineHeight: 1.1 }}>
              Business <span className="aczen-gradient-text">Insights</span>
            </h1>
            <p className="text-white/60 text-lg leading-relaxed" style={{ fontFamily: "'Exo 2', sans-serif", fontWeight: 300 }}>
              Expert articles, VAT updates, and practical guides to help your business stay informed and ahead of compliance requirements.
            </p>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 60L1440 60L1440 15C1200 45 960 0 720 15C480 30 240 0 0 15L0 60Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* Articles */}
      <section className="py-24 bg-white">
        <div className="container">
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-14">
            <motion.div variants={fadeUp} className="flex items-center justify-center gap-3 mb-4">
              <span className="h-px w-10 bg-[#00AEEF]" />
              <span className="aczen-section-label">Latest Articles</span>
              <span className="h-px w-10 bg-[#00AEEF]" />
            </motion.div>
            <motion.h2 variants={fadeUp} className="text-[#0A0E2E]" style={{ fontFamily: "'Exo 2', sans-serif", fontWeight: 800, fontSize: 'clamp(28px, 3.5vw, 48px)', letterSpacing: '-0.02em' }}>
              Business Insights & Guides
            </motion.h2>
          </motion.div>
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((a, i) => (
              <motion.div
                key={a.title}
                custom={i}
                variants={fadeUp}
                className="group bg-white rounded-2xl border border-gray-100 hover:border-[#2E3191]/20 hover:shadow-xl transition-all duration-300 overflow-hidden"
                whileHover={{ y: -4 }}
              >
                <div className="h-2" style={{ background: `linear-gradient(90deg, ${a.color}, #00AEEF)` }} />
                <div className="p-7">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full" style={{ background: `${a.color}15`, color: a.color, fontFamily: "'Exo 2', sans-serif" }}>{a.category}</span>
                  </div>
                  <h3 className="text-[#0A0E2E] font-bold text-base mb-3 leading-snug group-hover:text-[#2E3191] transition-colors" style={{ fontFamily: "'Exo 2', sans-serif" }}>{a.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-5" style={{ fontFamily: "'Exo 2', sans-serif", fontWeight: 300 }}>{a.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 text-xs text-gray-400" style={{ fontFamily: "'Exo 2', sans-serif" }}>
                      <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{a.date}</span>
                      <span>{a.readTime}</span>
                    </div>
                    <Link href="/contact">
                      <span className="text-xs font-semibold flex items-center gap-1 transition-colors" style={{ color: a.color, fontFamily: "'Exo 2', sans-serif" }}>
                        Read More <ArrowRight className="w-3 h-3" />
                      </span>
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24" style={{ background: 'linear-gradient(180deg, #f8f9ff 0%, #ffffff 100%)' }}>
        <div className="container">
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-14">
            <motion.div variants={fadeUp} className="flex items-center justify-center gap-3 mb-4">
              <span className="h-px w-10 bg-[#00AEEF]" />
              <span className="aczen-section-label">Common Questions</span>
              <span className="h-px w-10 bg-[#00AEEF]" />
            </motion.div>
            <motion.h2 variants={fadeUp} className="text-[#0A0E2E]" style={{ fontFamily: "'Exo 2', sans-serif", fontWeight: 800, fontSize: 'clamp(28px, 3.5vw, 48px)', letterSpacing: '-0.02em' }}>
              Frequently Asked Questions
            </motion.h2>
          </motion.div>
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="max-w-3xl mx-auto flex flex-col gap-3"
          >
            {faqs.map((faq, i) => (
              <motion.div key={faq.q} custom={i} variants={fadeUp}>
                <FAQItem q={faq.q} a={faq.a} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20" style={{ background: 'linear-gradient(135deg, #2E3191 0%, #353D9E 50%, #00AEEF 100%)' }}>
        <div className="container text-center">
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <motion.h2 variants={fadeUp} className="text-white mb-4" style={{ fontFamily: "'Exo 2', sans-serif", fontWeight: 800, fontSize: 'clamp(24px, 3vw, 40px)', letterSpacing: '-0.02em' }}>
              Have More Questions?
            </motion.h2>
            <motion.p variants={fadeUp} className="text-white/70 mb-8 max-w-xl mx-auto" style={{ fontFamily: "'Exo 2', sans-serif", fontWeight: 300 }}>
              Our experts are ready to answer your specific questions and provide tailored guidance.
            </motion.p>
            <motion.div variants={fadeUp}>
              <Link href="/contact">
                <button className="bg-white text-[#2E3191] font-bold px-10 py-4 rounded-xl text-base hover:bg-[#00AEEF] hover:text-white transition-all duration-200 flex items-center gap-2 mx-auto" style={{ fontFamily: "'Exo 2', sans-serif" }}>
                  Ask Our Experts <ArrowRight className="w-4 h-4" />
                </button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
