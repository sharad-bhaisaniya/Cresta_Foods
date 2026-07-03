import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import SectionHeading from '../components/common/SectionHeading';

const timeline = [
  {
    phase: 'Phase 1',
    title: 'Land & Infrastructure',
    desc: 'Selection of premium land with access to best-quality potato belts in Haryana.',
  },
  {
    phase: 'Phase 2',
    title: 'Machinery Installation',
    desc: 'Import and installation of European-standard processing and packaging equipment.',
  },
  {
    phase: 'Phase 3',
    title: 'Quality Systems',
    desc: 'Implementation of HACCP, GMP, and ISO 22000 quality management systems.',
  },
  {
    phase: 'Phase 4',
    title: 'Testing & Validation',
    desc: 'Rigorous product testing, process validation, and regulatory approvals.',
  },
  {
    phase: 'Phase 5',
    title: 'Production & Export',
    desc: 'Full-scale production commenced with exports to 40+ global markets.',
  },
];

const facilities = [
  {
    icon: '🏭',
    title: 'Production Plant',
    desc: '50,000 MT/year capacity drum drying facility with automated conveyor systems.',
  },
  {
    icon: '❄️',
    title: 'IQF Tunnel',
    desc: 'Individual Quick Freezing at -35°C for vegetables and french fries.',
  },
  {
    icon: '🔬',
    title: 'Quality Lab',
    desc: 'NABL-accredited in-house lab with microbiological and chemical testing capabilities.',
  },
  {
    icon: '📦',
    title: 'Packaging Unit',
    desc: 'Automated nitrogen-flushing packaging for extended shelf life.',
  },
  {
    icon: '🌡️',
    title: 'Cold Storage',
    desc: '10,000 MT controlled atmosphere cold storage at -18°C.',
  },
  {
    icon: '🚛',
    title: 'Logistics Hub',
    desc: 'Dedicated dispatch area with reefer truck access and export documentation support.',
  },
];

const certsBadges = [
  { name: 'HACCP', color: '#2E7D32' },
  { name: 'ISO 22000', color: '#1565C0' },
  { name: 'Halal', color: '#6A1B9A' },
  { name: 'Halal Indonesia', color: '#00695C' },
  { name: 'Export House', color: '#B71C1C' },
  { name: 'FSSAI', color: '#E65100' },
  { name: 'Kosher', color: '#0D47A1' },
  { name: 'GMP', color: '#33691E' },
];

const ManufacturingExcellence = () => {
  const [statsRef, statsInView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <>
      {/* Hero */}
      <section className="relative h-80 md:h-96 overflow-hidden">
        <img
          src="https://media.istockphoto.com/id/176012507/photo/single-potato.webp?a=1&b=1&s=612x612&w=0&k=20&c=zz_Zpoyp4F-B6rjkrHXpSOtsS0BO4OJRL_KmUwKGPQc="
          alt="Manufacturing Excellence"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-950/90 to-gray-900/70" />
        <div className="relative z-10 h-full flex items-center max-w-[1280px] mx-auto px-4 lg:px-8">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}>
            <div className="flex items-center gap-2 mb-3 text-sm text-gray-300">
              <Link to="/" className="hover:text-white">Home</Link>
              <span>/</span>
              <span className="text-white">Manufacturing Excellence</span>
            </div>
            <h1 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl text-white">
              Manufacturing Excellence
            </h1>
            <p className="text-secondary-400 text-base mt-2 font-body">World-Class Infrastructure & Quality Standards</p>
          </motion.div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-16 bg-white">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <SectionHeading
                subtitle="Our Standards"
                title="European-Standard Manufacturing"
                align="left"
                className="mb-6"
              />
              <p className="text-gray-600 font-body leading-relaxed mb-4">
                Our manufacturing facility in Karnal, Haryana is designed and operated to the highest
                European food safety and manufacturing standards. Every aspect of our production process
                — from raw material intake to final packaging — is tightly controlled and documented.
              </p>
              <p className="text-gray-600 font-body leading-relaxed">
                With state-of-the-art drum dryers, IQF tunnels, and automated packaging lines, we maintain
                consistent product quality across every batch we produce. Our HACCP and ISO 22000
                certifications are testaments to our unwavering commitment to food safety.
              </p>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.15 }}>
              <img
                src="https://images.unsplash.com/photo-1565514020179-026b92b84bb6?w=800&q=80"
                alt="Manufacturing"
                className="rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.15)] w-full h-80 object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section ref={statsRef} className="py-16 bg-primary-800">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            {[
              { value: 50000, suffix: ' MT/yr', label: 'Production Capacity', decimals: 0 },
              { value: 10, suffix: '+', label: 'Certifications', decimals: 0 },
              { value: 500, suffix: '/day', label: 'Lab Samples Tested', decimals: 0 },
              { value: 99.8, suffix: '%', label: 'Quality Pass Rate', decimals: 1 },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="font-heading font-bold text-4xl text-white mb-1">
                  {stat.value}{stat.suffix}
                </div>
                <div className="text-green-200 text-sm font-body">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
          <SectionHeading
            subtitle="How We Built It"
            title="Our Manufacturing Journey"
          />
          <div className="space-y-0">
            {timeline.map((step, i) => (
              <motion.div
                key={step.phase}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className={`flex items-center gap-8 mb-8 ${i % 2 === 1 ? 'flex-row-reverse' : ''}`}
              >
                <div className="flex-1 bg-white rounded-2xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.06)] border border-gray-100">
                  <span className="text-xs font-bold text-primary-600 tracking-widest uppercase">{step.phase}</span>
                  <h3 className="font-heading font-bold text-gray-900 text-base mt-1 mb-2">{step.title}</h3>
                  <p className="text-sm text-gray-500 font-body">{step.desc}</p>
                </div>
                <div className="w-12 h-12 bg-primary-700 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0 shadow-[0_4px_16px_rgba(46,125,50,0.3)]">
                  {i + 1}
                </div>
                <div className="flex-1 hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section className="py-20 bg-white">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
          <SectionHeading
            subtitle="Infrastructure"
            title="World-Class Facilities"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {facilities.map((fac, i) => (
              <motion.div
                key={fac.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-gray-50 rounded-2xl p-6 border border-gray-100 hover:bg-white hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] hover:border-primary-100 transition-all duration-300"
              >
                <div className="text-4xl mb-4">{fac.icon}</div>
                <h3 className="font-heading font-bold text-gray-900 text-base mb-2">{fac.title}</h3>
                <p className="text-sm text-gray-500 font-body leading-relaxed">{fac.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-16 bg-gray-900">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-8 text-center">
          <h2 className="font-heading font-bold text-3xl text-white mb-8">Our Certifications</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {certsBadges.map((cert, i) => (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="px-5 py-2.5 rounded-full text-white text-sm font-semibold font-body"
                style={{ backgroundColor: cert.color }}
              >
                {cert.name}
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default ManufacturingExcellence;
