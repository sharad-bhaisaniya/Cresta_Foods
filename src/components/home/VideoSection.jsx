import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
 HiArrowLongRight,
 HiOutlineMapPin,
 HiOutlineClipboardDocumentCheck,
 HiOutlineQrCode,
 HiOutlineBeaker,
 HiOutlineTruck,
 HiOutlineDocumentText,
 HiOutlineShieldCheck
} from 'react-icons/hi2';
import bgImage from '../../assets/images/secondorybanner.png';

const VideoSection = () => {
 return (
 <section className="relative py-0 overflow-hidden">
 <div className="relative h-auto min-h-[60vh] py-12 sm:py-16">
 {/* Background — guar field / onion harvest scene */}
 <img
 src={bgImage}
 alt="Cresta Foods — Quality Indian Ingredients"
 className="absolute inset-0 w-full h-full object-cover"
 />
 <div className="absolute inset-0 bg-black/80 sm:bg-gray-900/70" />

 {/* Content */}
 <div className="relative z-10 h-full min-h-full flex flex-col items-center justify-center text-center px-4">
 <motion.p
 initial={{ opacity: 0, y: -10 }}
 whileInView={{ opacity: 1, y: 0 }}
 viewport={{ once: true }}
 className="text-secondary-400 text-[10px] tracking-widest uppercase mb-3 font-body"
 >
 Chain of Custody
 </motion.p>
 <motion.h2
 initial={{ opacity: 0, y: 20 }}
 whileInView={{ opacity: 1, y: 0 }}
 viewport={{ once: true }}
 transition={{ delay: 0.1 }}
 className="font-heading text-white text-xl sm:text-2xl md:text-3xl lg:text-4xl mb-5 max-w-5xl xl:max-w-6xl mx-auto"
 >
 From Farm Lot to Bill of Lading: Documented Chain of Custody
 </motion.h2>
 <motion.p
 initial={{ opacity: 0, y: 16 }}
 whileInView={{ opacity: 1, y: 0 }}
 viewport={{ once: true }}
 transition={{ delay: 0.2 }}
 className="text-gray-300 text-[13px] sm:text-sm max-w-4xl xl:max-w-5xl mx-auto mb-8 sm:mb-10 font-body leading-relaxed sm:leading-loose px-2 sm:px-0"
 >
 Every consignment carries an unbroken audit trail — from the approved farm cluster where raw material originates, to post-landing support at your port. Seven checkpoints. Zero undocumented handoffs. We assign a unique Cresta Lot Code to every consignment at the mill. That code ties together farm origin, lab results, container number, and shipping documents — all retrievable for 12 months.
 </motion.p>

 <motion.div
 initial={{ opacity: 0, scale: 0.9 }}
 whileInView={{ opacity: 1, scale: 1 }}
 viewport={{ once: true }}
 transition={{ delay: 0.3 }}
 className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center w-full px-4 sm:px-0 max-w-xs sm:max-w-none mx-auto"
 >
 
 </motion.div>

 {/* Key specs strip */}
 <motion.div
 initial={{ opacity: 0, y: 20 }}
 whileInView={{ opacity: 1, y: 0 }}
 viewport={{ once: true }}
 transition={{ delay: 0.4 }}
 className="mt-10 sm:mt-12 flex flex-wrap lg:flex-nowrap items-start justify-start lg:justify-between gap-y-12 lg:gap-y-0 w-full max-w-full mx-auto px-4 sm:px-8 lg:px-16 xl:px-24"
 >
 {[
 { num: '01', emoji: '🌾', label: 'Approved Farm Clusters', desc: 'Raw material sourced only from pre-approved, geo-mapped farm clusters in Rajasthan (guar) and Gujarat/MP (onion). Farm-level traceability begins here.' },
 { num: '02', emoji: '🏭', label: 'QA at Partner Mill', desc: 'Incoming raw material tested at partner mill for moisture, aflatoxin, and physical parameters before processing begins. Rejected batches are not processed.' },
 { num: '03', emoji: '🏷️', label: 'Cresta Lot Coding', desc: 'Each production lot is assigned a unique Cresta Lot Code linking farm origin, processing date, mill ID, and batch parameters. The code appears on every document and bag.' },
 { num: '04', emoji: '🔬', label: 'NABL Lab Testing', desc: 'Finished product tested at NABL-accredited third-party laboratory. Parameters include viscosity, mesh compliance, TPC, aflatoxin B1, moisture, and ash. COA issued against your specification.' },
 { num: '05', emoji: '📦', label: 'Container Stuffing Under Supervision', desc: 'Container loading is supervised and documented. Bag count, gross weight, container seal number, and stuffing photographs are recorded and shared with the buyer before sailing.' },
 { num: '06', emoji: '⚓', label: 'Port Clearance — Mundra', desc: 'Export cleared through Mundra Port with full documentation: Commercial Invoice, Packing List, Bill of Lading, COO, Phytosanitary Certificate, COA, and MSDS where applicable.' },
 { num: '07', emoji: '🤝', label: 'Post-Landing Support', desc: 'We remain available after the container lands — for customs documentation, import queries, and quality feedback. Traceability archive accessible for 12 months post-shipment.' },
 ].map((item, idx, array) => {
 const isLast = idx === array.length - 1;
 return (
 <div 
 key={item.num} 
 className="flex-1 min-w-[240px] lg:min-w-0 flex flex-col text-left pr-4 lg:pr-6"
 >
 {/* Top row: Box and Line */}
 <div className="flex items-center mb-6">
 <div className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 border border-[#c8922a]/60 flex items-center justify-center text-[#c8922a] text-[13px] sm:text-[15px] font-heading font-medium tracking-wider">
 {item.num}
 </div>
 {/* Connecting Line */}
 {!isLast && (
 <div className="flex-1 h-[1px] bg-gradient-to-r from-[#c8922a]/50 to-transparent ml-0" />
 )}
 </div>
 
 {/* Emoji */}
 <div className="text-xl sm:text-2xl mb-4 opacity-90">{item.emoji}</div>
 
 {/* Title */}
 <h3 className="font-heading font-medium text-[#c8922a] text-[13px] sm:text-[15px] mb-3 leading-snug pr-2">
 {item.label}
 </h3>
 
 {/* Description */}
 <p className="text-white text-[12px] sm:text-[13px] leading-relaxed font-body pr-2 lg:pr-4">
 {item.desc}
 </p>
 </div>
 );
 })}
 </motion.div>
 </div>
 </div>
 </section>
 );
};

export default VideoSection;
