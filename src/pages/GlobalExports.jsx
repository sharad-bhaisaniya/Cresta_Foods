import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { HiArrowLongRight, HiCheckBadge } from 'react-icons/hi2';

// ─── Quality Assurance Data ───────────────────────────────────────────────────
const qualitySteps = [
  {
    step: '01',
    title: 'Supplier Qualification & Audit',
    desc: 'We source only from manufacturers holding FSSC 22000, ISO 22000, or FSSAI certifications. Before onboarding, we conduct facility audits and review third-party lab accreditation status.',
    icon: '🏭',
  },
  {
    step: '02',
    title: 'Pre-Production Specification Alignment',
    desc: 'Every lot is produced against a pre-agreed specification sheet covering particle size, viscosity, moisture, microbiological limits, heavy metals, and residual pesticides.',
    icon: '📋',
  },
  {
    step: '03',
    title: 'In-Process & Batch Testing',
    desc: 'Manufacturers conduct in-process testing at multiple points. For Guar Gum: viscosity, moisture, pH, ash. For Onions: moisture, color, Aw, total microbial count, and yeast & mold.',
    icon: '🔬',
  },
  {
    step: '04',
    title: 'Pre-Shipment Inspection & COA',
    desc: 'Every shipment includes a full Certificate of Analysis (COA) from a NABL-accredited lab. Retention samples are held for 12 months. Pre-shipment inspection by third-party (SGS/Intertek) available on request.',
    icon: '✅',
  },
  {
    step: '05',
    title: 'Traceability & Transparency',
    desc: (
      <>
        We understand the importance of product traceability in international supply chains. Our documentation process is designed to support:
        <ul className="list-disc ml-4 mt-2 space-y-1">
          <li>Batch Identification</li>
          <li>Shipment Traceability</li>
          <li>Product Specification Records</li>
          <li>Quality Documentation Review</li>
          <li>Consistent Supply Management</li>
        </ul>
      </>
    ),
    icon: '📊',
  },
];

const qualityCerts = [
  { name: 'FSSAI', desc: 'Food Safety & Standards Authority of India' },
  { name: 'FSSC 22000', desc: 'Food Safety System Certification' },
  { name: 'ISO 22000', desc: 'Food Safety Management System' },
  { name: 'HACCP', desc: 'Hazard Analysis Critical Control Points' },
  { name: 'APEDA', desc: 'Agricultural & Processed Food Products Export Development Authority' },
  { name: 'Halal', desc: 'Halal Certified' },
  { name: 'Kosher', desc: 'Kosher Certified' },
  { name: 'BRCGS', desc: 'British Retail Consortium Global Standards' },
  { name: 'GMP', desc: 'Good Manufacturing Practice' },
];

// ─── Packaging & Shipping Data ────────────────────────────────────────────────
const packagingOptions = [
  {
    title: 'Standard Export Packaging',
    icon: '📦',
    desc: '25 kg multi-wall paper bags with polythene liner (Guar Gum / Onion Products). 50 kg PP bags for Guar Meal. Palletised and stretch-wrapped for container loading.',
    features: ['25 kg paper bags (Guar Gum / Onions)', '50 kg PP bags (Guar Meal)', 'Palletised & stretch-wrapped', 'Container-load quantities'],
  },
  {
    title: 'Custom & Private Label',
    icon: '🏷️',
    desc: 'Custom bag printing with buyer\'s brand name and logo. Variable pack sizes from 1 kg retail bags to 25 kg bulk bags. MOQ applies for custom printing.',
    features: ['Buyer brand printing', '1 kg – 25 kg pack sizes', 'Custom label design', 'MOQ: 1 container (20ft)'],
  },
  {
    title: 'Moisture-Controlled Storage',
    icon: '🌡️',
    desc: 'All products stored in dry, cool warehouses with humidity and temperature monitoring. First-in-first-out (FIFO) stock rotation ensures freshness and shelf life compliance.',
    features: ['Dry, cool warehousing', 'Humidity monitoring', 'FIFO stock rotation', 'Shelf life tracking'],
  },
  {
    title: 'Shipping & Incoterms',
    icon: '🚢',
    desc: 'All shipments from Mundra Port, Gujarat, India. FOB Mundra, CIF, and CFR Incoterms available. Full container load (FCL) and groupage (LCL) options. Transit time estimates on request.',
    features: ['FOB / CIF / CFR available', 'FCL & LCL options', 'Mundra Port, Gujarat', 'Estimated transit times provided'],
  },
];

const GlobalExports = () => {
  const [activeTab, setActiveTab] = useState('quality');

  return (
    <>
      <title>Global Exports | Cresta Foods — Quality Assurance & Packaging</title>

      {/* Hero */}
      <section className="relative h-48 sm:h-[40vh] min-h-[250px] overflow-hidden flex items-end">
        <img
          src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1920&q=80"
          alt="Cresta Foods Global Exports"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gray-900/40 dark:bg-gray-900/60" />
        <div className="relative z-10 w-full max-w-[1280px] mx-auto px-4 lg:px-8 pb-6 sm:pb-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="flex items-center gap-2 text-[12px] sm:text-[13px] font-heading font-bold uppercase tracking-widest text-gray-300 flex-wrap">
              <Link to="/" className="hover:text-white transition-colors">Home</Link>
              <span className="text-gray-500">/</span>
              <span className="text-white">Global Exports</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Tab navigation */}
      <div className="sticky md:top-22 top-20 z-40 bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 shadow-sm" id="quality">
        <div className="max-w-[1280px] mx-auto">
          <div className="flex overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            {[
              { id: 'quality', label: '🔬 Quality Assurance' },
              { id: 'packaging', label: '📦 Packaging & Shipping' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 min-w-[50%] sm:min-w-max px-4 sm:px-6 py-4 text-[12px] sm:text-[13px] font-bold border-b-2 uppercase tracking-widest transition-all duration-200 whitespace-nowrap text-center ${activeTab === tab.id
                  ? 'border-primary-700 text-primary-700'
                  : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200'
                  }`}
              >
                <div className="flex items-center justify-center gap-2">
                  <motion.span
                    animate={activeTab !== tab.id ? { opacity: [0.6, 1, 0.6] } : { opacity: 1 }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    {tab.label}
                  </motion.span>
                  {activeTab !== tab.id && (
                    <motion.span
                      animate={{ opacity: [1, 0.3, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                      className="w-1.5 h-1.5 bg-primary-500 rounded-full"
                    />
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Quality Assurance Tab */}
      {activeTab === 'quality' && (
        <section className="relative overflow-hidden py-8 sm:py-12 bg-gray-50 dark:bg-gray-900">
          {/* Background glow effects for dark mode */}
          <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-primary-500/10 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2 pointer-events-none hidden dark:block" />
          <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-primary-500/10 rounded-full blur-[100px] translate-x-1/3 translate-y-1/3 pointer-events-none hidden dark:block" />

          <div className="relative z-10 max-w-[1280px] mx-auto px-4 lg:px-8 pt-6 sm:pt-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-10 sm:mb-16"
            >
              {/* Top part: Eyebrow and Heading */}
              <div className="mb-6 lg:mb-8">
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-8 sm:w-12 h-[1px] bg-accent"></div>
                  <p className="text-accent text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.2em]">
                    Quality Assurance
                  </p>
                </div>
                <h1 className="font-heading text-4xl sm:text-5xl md:text-5xl lg:text-6xl text-gray-900 dark:text-white leading-[1.1]">
                  Quality You Can Verify
                </h1>
              </div>

              {/* Bottom part: 2 Columns */}
              <div className="flex flex-col lg:flex-row justify-between gap-8 lg:gap-16">
                {/* Left Side: Text & Priorities */}
                <div className="flex-1">
                  <div className="text-gray-600 dark:text-gray-400 text-[14px] sm:text-[15px] leading-relaxed space-y-5 max-w-xl">
                    <p>
                      At Cresta Foods, we believe quality is not defined by claims, but by consistency, transparency, and compliance.
                    </p>
                    <p className="pt-2 text-gray-900 dark:text-white font-medium">
                      Our quality approach is built around three priorities:
                    </p>
                    <ul className="flex flex-col sm:flex-row gap-4 sm:gap-6 font-bold text-gray-800 dark:text-gray-200 uppercase tracking-widest text-[11px] sm:text-[12px] pt-1">
                      <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-primary-500 rounded-full flex-shrink-0"></span> Product Consistency</li>
                      <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-primary-500 rounded-full flex-shrink-0"></span> Food Safety & Compliance</li>
                      <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-primary-500 rounded-full flex-shrink-0"></span> Documentation Accuracy</li>
                    </ul>
                  </div>
                </div>

                {/* Right Side: Text */}
                <div className="lg:w-[45%]">
                  <div className="text-gray-600 dark:text-gray-400 text-[14px] sm:text-[15px] leading-relaxed border-l border-primary-500/20 pl-6 lg:pl-8">
                    <p>
                      As an exporter of Hydrocolloids, Thickeners, and Dehydrated Onion Products, our focus is on sourcing from qualified manufacturing partners, verifying product specifications, and ensuring that every shipment is supported by the documentation required for international trade.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* 5-step process */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-10 sm:mb-16">
              {qualitySteps.map((step, i) => (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className={`bg-white dark:bg-gray-800 rounded-xl p-5 sm:p-6 border border-transparent dark:border-gray-700 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)] dark:shadow-none flex items-start gap-4 sm:gap-6 hover:-translate-y-1 transition-all duration-300 group ${i === 4 ? 'md:col-span-2' : ''}`}
                >
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gray-50 dark:bg-gray-900 rounded-lg flex items-center justify-center text-primary-600 dark:text-primary-400 font-bold border border-gray-100 dark:border-gray-700 uppercase tracking-widest text-[11px] sm:text-[12px] shadow-sm">
                      {step.step}
                    </div>
                    <div className="text-2xl sm:text-3xl mt-3 text-center opacity-80">{step.icon}</div>
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-gray-900 dark:text-white uppercase tracking-widest text-[14px] sm:text-[15px] mb-2">{step.title}</h3>
                    <div className="text-gray-600 dark:text-gray-400 text-[13px] sm:text-[14px] leading-relaxed">{step.desc}</div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Certifications grid */}
            <div className="text-center mb-6 sm:mb-8">
              <h2 className="font-heading font-bold text-xl sm:text-2xl text-gray-800 dark:text-white uppercase tracking-widest mb-2 sm:mb-3">Certifications & Compliance</h2>
              <p className="text-gray-600 dark:text-gray-400 text-[13px] sm:text-[14px]">Our supply chain partners hold the following certifications</p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4 mb-10 sm:mb-16">
              {qualityCerts.map((cert, i) => (
                <motion.div
                  key={cert.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.04 }}
                  className="bg-white dark:bg-gray-800 rounded-xl p-4 sm:p-5 border border-transparent dark:border-gray-700 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)] dark:shadow-none text-center hover:-translate-y-1 transition-all duration-300"
                >
                  <HiCheckBadge className="w-5 h-5 sm:w-6 sm:h-6 text-primary-500 mx-auto mb-2 sm:mb-3" />
                  <div className="font-heading font-bold text-gray-900 dark:text-white text-[12px] sm:text-[13px] uppercase tracking-widest">{cert.name}</div>
                  <div className="text-[11px] sm:text-[12px] text-gray-500 dark:text-gray-400 mt-1.5 leading-relaxed">{cert.desc}</div>
                </motion.div>
              ))}
            </div>

            {/* Traceability info box */}
            <div className="bg-white dark:bg-gray-800 border border-transparent dark:border-gray-700 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)] dark:shadow-none rounded-xl p-3 sm:p-8">
              <div className="grid grid-cols-3 gap-1 sm:gap-6 items-center">
                <div className="text-center px-1 sm:px-0">
                  <div className="text-lg sm:text-3xl md:text-4xl font-heading font-bold text-primary-700 dark:text-primary-400 mb-1 sm:mb-2">100%</div>
                  <div className="text-gray-600 dark:text-gray-300 text-[10px] sm:text-[11px] uppercase tracking-widest font-bold">COA with every shipment</div>
                </div>
                <div className="text-center border-x border-gray-100 dark:border-gray-700 px-1 sm:px-4">
                  <div className="text-lg sm:text-3xl md:text-4xl font-heading font-bold text-primary-700 dark:text-primary-400 mb-1 sm:mb-2">12mo</div>
                  <div className="text-gray-600 dark:text-gray-300 text-[10px] sm:text-[11px] uppercase tracking-widest font-bold">Retention sample archive</div>
                </div>
                <div className="text-center px-1 sm:px-4">
                  <div className="text-lg sm:text-3xl md:text-4xl font-heading font-bold text-primary-700 dark:text-primary-400 mb-1 sm:mb-2">NABL</div>
                  <div className="text-gray-600 dark:text-gray-300 text-[10px] sm:text-[11px] uppercase tracking-widest font-bold">Accredited lab testing</div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Packaging & Shipping Tab */}
      {activeTab === 'packaging' && (
        <section className="relative overflow-hidden py-8 sm:py-12 bg-gray-50 dark:bg-gray-900" id="packaging">
          {/* Background glow effects for dark mode */}
          <div className="absolute top-1/2 left-1/2 w-[600px] h-[600px] bg-primary-500/10 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2 pointer-events-none hidden dark:block" />

          <div className="relative z-10 max-w-[1280px] mx-auto px-4 lg:px-8 pt-6 sm:pt-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-10 sm:mb-16"
            >
              {/* Top part: Eyebrow and Heading */}
              <div className="mb-6 lg:mb-8">
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-8 sm:w-12 h-[1px] bg-accent"></div>
                  <p className="text-accent text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.2em]">
                    Packaging & Customization
                  </p>
                </div>
                <h1 className="font-heading text-4xl sm:text-5xl md:text-5xl lg:text-6xl text-gray-900 dark:text-white leading-[1.1]">
                  Packaging Solutions Tailored to Your Requirements
                </h1>
              </div>

              {/* Bottom part: 2 Columns */}
              <div className="flex flex-col lg:flex-row justify-between gap-8 lg:gap-16">
                {/* Left Side: Text & Priorities */}
                <div className="flex-1">
                  <div className="text-gray-600 dark:text-gray-400 text-[14px] sm:text-[15px] leading-relaxed space-y-6 max-w-xl">
                    <p>
                      At Cresta Foods, we understand that packaging requirements vary across industries, markets, and applications. We offer flexible packaging solutions designed to meet the specific needs of international importers, distributors, food manufacturers, and industrial users.
                    </p>

                    <div>
                      <p className="text-gray-900 dark:text-white font-medium mb-3">
                        Available Packaging Options:
                      </p>
                      <ul className="flex flex-wrap gap-4 sm:gap-6 font-bold text-gray-800 dark:text-gray-200 uppercase tracking-widest text-[11px] sm:text-[12px]">
                        <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-primary-500 rounded-full flex-shrink-0"></span> Paper Bags</li>
                        <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-primary-500 rounded-full flex-shrink-0"></span> Poly Bags</li>
                        <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-primary-500 rounded-full flex-shrink-0"></span> HDPE Bags with Liners</li>
                        <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-primary-500 rounded-full flex-shrink-0"></span> Multi-Layer Export Packaging</li>
                        <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-primary-500 rounded-full flex-shrink-0"></span> Bulk Packaging Solutions</li>
                        <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-primary-500 rounded-full flex-shrink-0"></span> Customized Formats</li>
                      </ul>
                    </div>

                    <div>
                      <p className="text-gray-900 dark:text-white font-medium mb-2">Flexible Pack Sizes</p>
                      <p>
                        Products can be supplied in a wide range of packaging sizes based on your requirements, from small retail packs to large industrial bulk packs.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right Side: Text */}
                <div className="lg:w-[45%]">
                  <div className="text-gray-600 dark:text-gray-400 text-[14px] sm:text-[15px] leading-relaxed border-l border-primary-500/20 pl-6 lg:pl-8 space-y-6">
                    <p>
                      Whether you require bulk industrial packaging or customized retail-ready solutions, we work closely with our supply partners to provide packaging that aligns with your product, market, and logistics requirements.
                    </p>

                    <div>
                      <p className="text-gray-900 dark:text-white font-medium mb-2">Private Label & White Label Solutions</p>
                      <p className="mb-3">We also support:</p>
                      <ul className="flex flex-col gap-2 font-bold text-gray-800 dark:text-gray-200 uppercase tracking-widest text-[11px] sm:text-[12px]">
                        <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-primary-500 rounded-full flex-shrink-0"></span> Private Label Packaging</li>
                        <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-primary-500 rounded-full flex-shrink-0"></span> White Label Solutions</li>
                        <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-primary-500 rounded-full flex-shrink-0"></span> Custom Brand Labels</li>
                        <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-primary-500 rounded-full flex-shrink-0"></span> Custom Packaging Design</li>
                        <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-primary-500 rounded-full flex-shrink-0"></span> Product Identification Labels</li>
                        <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-primary-500 rounded-full flex-shrink-0"></span> Market-Specific Packaging Requirements</li>
                      </ul>
                      <p className="mt-4">
                        At Cresta Foods, our goal is to provide packaging solutions that not only protect product quality during transit but also support your branding and market requirements.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Special Note */}
              <div className="mt-8 sm:mt-12 bg-primary-500/10 border border-primary-500/20 rounded-xl p-4 sm:p-5 text-center">
                <p className="text-primary-700 dark:text-primary-400 font-bold uppercase tracking-[0.2em] text-[12px] sm:text-[13px]">
                  Custom Pack Sizes <span className="mx-2 sm:mx-4 text-primary-300">|</span> Private & White Label <span className="mx-2 sm:mx-4 text-primary-300">|</span> Export Ready Packaging
                </p>
              </div>
            </motion.div>

            {/* 4 packaging options */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-10 sm:mb-16">
              {packagingOptions.map((option, i) => (
                <motion.div
                  key={option.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="bg-white dark:bg-gray-800 rounded-xl p-5 sm:p-6 border border-transparent dark:border-gray-700 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)] dark:shadow-none hover:-translate-y-1 transition-all duration-300 group"
                >
                  <div className="text-3xl sm:text-4xl mb-4 sm:mb-5 opacity-80">{option.icon}</div>
                  <h3 className="font-heading font-bold text-gray-900 dark:text-white uppercase tracking-widest text-[14px] sm:text-[15px] mb-2 sm:mb-3">{option.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-[13px] sm:text-[14px] leading-relaxed mb-4 sm:mb-6">{option.desc}</p>
                  <ul className="space-y-2 sm:space-y-3 border-t border-gray-100 dark:border-gray-700 pt-4 sm:pt-6">
                    {option.features.map((feat, fi) => (
                      <li key={fi} className="flex items-center gap-2 sm:gap-3 text-[13px] sm:text-[14px] text-gray-600 dark:text-gray-400 font-bold">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary-500 flex-shrink-0" />
                        {feat}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>

            {/* Shipping info table */}
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-transparent dark:border-gray-700 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)] dark:shadow-none overflow-hidden mb-10 sm:mb-12">
              <div className="bg-gray-50 dark:bg-gray-900 border-b border-gray-100 dark:border-gray-700 px-5 sm:px-8 py-4 sm:py-5">
                <h3 className="font-heading font-bold text-gray-900 dark:text-white uppercase tracking-widest text-[14px] sm:text-[15px]">Shipping Details</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-[13px] sm:text-[14px]">
                  <thead className="bg-white dark:bg-gray-800 border-b border-gray-100 dark:border-gray-700">
                    <tr>
                      <th className="text-left px-5 sm:px-8 py-3 sm:py-4 text-[11px] sm:text-[12px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest">Parameter</th>
                      <th className="text-left px-5 sm:px-8 py-3 sm:py-4 text-[11px] sm:text-[12px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest">Details</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { param: 'Port of Loading', val: 'Mundra Port, Gujarat, India' },
                      { param: 'Incoterms', val: 'FOB, CFR, CIF (on request)' },
                      { param: 'Container Options', val: '20ft FCL, 40ft FCL, LCL available' },
                      { param: 'Minimum Order', val: '1 container (FCL) / Negotiable for first order' },
                      { param: 'Payment Terms', val: 'LC at sight / TT advance / Negotiable' },
                      { param: 'Lead Time', val: '2–4 weeks from order confirmation' },
                      { param: 'Documents Provided', val: 'COA, TDS, COO, Phytosanitary, Invoice, Packing List, Bill of Lading' },
                      { param: 'APEDA', val: 'Registered Exporter' },
                    ].map((row, i) => (
                      <tr key={row.param} className={`border-b border-gray-50 dark:border-gray-700 ${i % 2 === 0 ? 'bg-gray-50/50 dark:bg-gray-800/30' : 'bg-white dark:bg-gray-800'}`}>
                        <td className="px-5 sm:px-8 py-3 sm:py-4 font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider text-[11px] sm:text-[12px] whitespace-nowrap">{row.param}</td>
                        <td className="px-5 sm:px-8 py-3 sm:py-4 text-gray-600 dark:text-gray-400 text-[13px] sm:text-[14px]">{row.val}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* CTA */}
            <div className="bg-white dark:bg-gray-800 border border-transparent dark:border-gray-700 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)] dark:shadow-none rounded-xl p-8 sm:p-12 text-center">
              <h3 className="font-heading font-bold text-gray-900 dark:text-white uppercase tracking-widest text-xl sm:text-2xl mb-3 sm:mb-4">Ready to Place Your First Order?</h3>
              <p className="text-gray-600 dark:text-gray-400 text-[13px] sm:text-[14px] leading-relaxed mb-6 sm:mb-8 max-w-lg mx-auto">
                We'll walk you through specs, sampling, packaging options, and logistics step by step.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 sm:gap-2 px-6 py-3 bg-primary-700 text-white font-bold text-[12px] sm:text-[13px] uppercase tracking-widest rounded-full hover:bg-primary-800 transition-all shadow-md shadow-primary-700/20"
              >
                Start the Conversation <HiArrowLongRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      )}
    </>
  );
};

export default GlobalExports;
