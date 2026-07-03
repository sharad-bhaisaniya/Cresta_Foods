import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const steps = [
 { num: '01', title: 'Inquiry & Requirements', desc: 'Share your product, grade, quantity, packaging preference, destination port, and any specific requirements.' },
 { num: '02', title: 'Quotation', desc: 'We provide a detailed, competitive quote with full product specs, Incoterms, lead time, and payment terms.' },
 { num: '03', title: 'Sample Dispatch', desc: 'On request, trial samples are dispatched for your independent quality testing and approval before commitment.' },
 { num: '04', title: 'Order Confirmation', desc: 'Purchase order received, proforma invoice issued, and payment terms confirmed and agreed in writing.' },
 { num: '05', title: 'Sourcing & QC', desc: 'We source, pack, and independently test the consignment at the production facility against your specification.' },
 { num: '06', title: 'Shipment & Documents', desc: 'Full shipment dispatched. All documents — BL, COA, COO, Phytosanitary, Invoice — provided promptly.' },
];

const StatisticsSection = () => {
 const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

 return (
 <section ref={ref} className="py-8 md:py-10 lg:py-12 bg-gray-50 dark:bg-gray-800 relative overflow-hidden">
 {/* Minimal background pattern */}
 <div className="absolute inset-0 opacity-40">
 <div className="absolute inset-0" style={{
 backgroundImage: 'radial-gradient(circle at 2px 2px, #e5e7eb 1px, transparent 0)',
 backgroundSize: '30px 30px',
 }} />
 </div>

 <div className="max-w-[1400px] mx-auto px-4 lg:px-8 relative">
 <motion.div
 initial={{ opacity: 0, y: 20 }}
 animate={inView ? { opacity: 1, y: 0 } : {}}
 transition={{ duration: 0.6 }}
 className="text-center mb-8 lg:mb-10"
 >
 <p className="text-primary-600 text-[10px] tracking-widest uppercase font-body mb-3">
 Step by Step
 </p>
 <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl text-gray-900 dark:text-white mb-4">
 From Your Inquiry to Your Port
 </h2>
 <p className="text-gray-500 text-sm sm:text-base font-body max-w-2xl mx-auto">
 A transparent, six-step process built entirely around your import requirements — with no surprises at any stage.
 </p>
 </motion.div>

 <div className="relative">
 {/* Horizontal Line connecting steps on large screens */}
 <div className="hidden lg:block absolute top-[28px] left-[8%] right-[8%] h-[2px] bg-gray-200 dark:bg-gray-700 z-0" />

 <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 sm:gap-8 relative z-10">
 {steps.map((step, i) => (
 <motion.div
 key={step.num}
 initial={{ opacity: 0, y: 24 }}
 animate={inView ? { opacity: 1, y: 0 } : {}}
 transition={{ delay: i * 0.08, duration: 0.5 }}
 className="text-center group flex flex-col items-center"
 >
 <div className="w-12 h-12 sm:w-14 sm:h-14 bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 flex items-center justify-center text-lg sm:text-xl font-heading text-gray-900 dark:text-white mb-5 group-hover:border-primary-600 group-hover:text-primary-600 transition-colors shadow-sm rounded-xl">
 {step.num}
 </div>
 <h3 className="font-heading text-[13px] sm:text-[14px] text-gray-900 dark:text-white mb-2 leading-snug">
 {step.title}
 </h3>
 <p className="text-gray-500 dark:text-gray-400 text-[12px] sm:text-[13px] leading-relaxed font-body">
 {step.desc}
 </p>
 </motion.div>
 ))}
 </div>
 </div>
 </div>
 </section>
 );
};

export default StatisticsSection;
