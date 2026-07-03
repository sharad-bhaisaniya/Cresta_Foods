import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const SpecificationDriven = () => {
  return (
    <section className="relative w-full pt-16 md:pt-24 pb-0 bg-transparent overflow-hidden">
      <div className="w-full mx-auto px-4 sm:px-6 lg:px-[6%] mb-10 md:mb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col"
          >
            {/* Eyebrow */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-[1px] bg-accent"></div>
              <span className="text-accent text-[8px] md:text-[10px] font-semibold tracking-[0.2em] uppercase font-body">
                India's Finest Ingredients - Exported Worldwide
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-gray-900 dark:text-white leading-[1.1] mb-6 font-heading font-normal">
              Specification-Driven <br />
              Supply of Indian <br />
              <span className="text-accent italic">
                Dehydrated Onion, <br />
                Guar Hydrocolloids, <br />
                and Feed Proteins
              </span>
            </h1>

            {/* Sub-eyebrow */}
            <div className="mb-6 flex items-center justify-start text-gray-500 dark:text-gray-400 text-xs md:text-sm tracking-widest uppercase font-body">
              <span className="mr-2">—</span> Sourcing Excellence Delivered Globally <span className="ml-2">—</span>
            </div>

            {/* Description */}
            <p className="text-gray-600 dark:text-gray-400 text-sm md:text-base leading-relaxed font-body mb-10 max-w-lg">
              Three core platforms: <strong className="font-medium text-gray-800 dark:text-gray-200">Dehydrated Allium</strong> for flavor systems, <strong className="font-medium text-gray-800 dark:text-gray-200">Guar galactomannans</strong> for rheology control, <strong className="font-medium text-gray-800 dark:text-gray-200">Guar protein concentrates</strong> for animal nutrition. All with plant-level COA and export documentation.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap items-center gap-4">
              <Link to="/products" className="bg-accent hover:bg-accent-600 text-white font-body text-xs md:text-sm font-semibold tracking-wider uppercase px-8 py-4 transition-colors duration-300">
                Explore Products
              </Link>
              <Link to="/contact" className="bg-transparent border border-gray-300 dark:border-gray-700 hover:border-accent text-gray-800 dark:text-white font-body text-xs md:text-sm font-semibold tracking-wider uppercase px-8 py-4 transition-colors duration-300">
                Request a Quote
              </Link>
            </div>
          </motion.div>

          {/* Right Column - Stats */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full"
          >
            <div className="border border-gray-200 dark:border-gray-800/50 bg-gray-50/50 dark:bg-gray-900/20 backdrop-blur-sm p-2">
              <div className="grid grid-cols-2 md:flex md:flex-col">

                {/* Stat 1 */}
                <div className="flex flex-col md:flex-row items-start gap-2 md:gap-6 p-4 md:p-6 border-b border-r md:border-r-0 border-gray-200 dark:border-gray-800">
                  <div className="text-3xl md:text-4xl lg:text-5xl font-heading text-accent md:min-w-[3rem]">6</div>
                  <div>
                    <h4 className="text-gray-900 dark:text-white text-sm md:text-base font-semibold font-body mb-1 leading-tight">Export Products</h4>
                    <p className="text-gray-500 dark:text-gray-400 text-[11px] md:text-sm font-body leading-relaxed">Across 2 premium categories</p>
                  </div>
                </div>

                {/* Stat 2 */}
                <div className="flex flex-col md:flex-row items-start gap-2 md:gap-6 p-4 md:p-6 border-b border-gray-200 dark:border-gray-800">
                  <div className="text-3xl md:text-4xl lg:text-5xl font-heading text-accent md:min-w-[3rem]">80%</div>
                  <div>
                    <h4 className="text-gray-900 dark:text-white text-sm md:text-base font-semibold font-body mb-1 leading-tight">India's Global Guar Share</h4>
                    <p className="text-gray-500 dark:text-gray-400 text-[11px] md:text-sm font-body leading-relaxed">We source from the heartland, Rajasthan</p>
                  </div>
                </div>

                {/* Stat 3 */}
                <div className="flex flex-col md:flex-row items-start gap-2 md:gap-6 p-4 md:p-6 border-r md:border-r-0 md:border-b border-gray-200 dark:border-gray-800">
                  <div className="text-3xl md:text-4xl lg:text-5xl font-heading text-accent md:min-w-[3rem]">12+</div>
                  <div>
                    <h4 className="text-gray-900 dark:text-white text-sm md:text-base font-semibold font-body mb-1 leading-tight">Export Destinations</h4>
                    <p className="text-gray-500 dark:text-gray-400 text-[11px] md:text-sm font-body leading-relaxed">5 continents, growing annually</p>
                  </div>
                </div>

                {/* Stat 4 */}
                <div className="flex flex-col md:flex-row items-start gap-2 md:gap-6 p-4 md:p-6 border-gray-200 dark:border-gray-800">
                  <div className="text-3xl md:text-4xl lg:text-5xl font-heading text-accent md:min-w-[3rem]">24h</div>
                  <div>
                    <h4 className="text-gray-900 dark:text-white text-sm md:text-base font-semibold font-body mb-1 leading-tight">Inquiry Response</h4>
                    <p className="text-gray-500 dark:text-gray-400 text-[11px] md:text-sm font-body leading-relaxed">Every inquiry answered within one business day</p>
                  </div>
                </div>

              </div>
            </div>
          </motion.div>

        </div>

        {/* Scroll Indicator (optional, keeping it subtle) */}
        {/* <div className="hidden lg:flex flex-col items-center justify-center mt-12 opacity-50">
          <span className="text-[10px] tracking-widest uppercase font-body text-gray-500 mb-2">Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-gray-400 to-transparent"></div>
        </div> */}
      </div>

      {/* Bottom Badges */}
      <div className="w-full border-t border-gray-200 dark:border-gray-800 bg-gray-50/30 dark:bg-gray-900/10">
        <div className="flex flex-wrap w-full">
          {[
            "Batch-to-Batch Viscosity Variance <5%",
            "Aflatoxin B1 <5 PPB Guaranteed",
            "12-Month Traceability Archive",
            "Granulation: 98% Through Declared Mesh",
            "Pre-Shipment Testing",
            "COA Per Lot",
            "TPC Guaranteed <10,000 CFU/g"
          ].map((badge, idx) => (
            <div key={idx} className="w-1/2 md:w-1/3 lg:w-auto lg:flex-1 px-3 py-3 md:py-4 flex items-center justify-start lg:justify-center gap-2 border-b border-r lg:border-b-0 border-gray-200 dark:border-gray-800 lg:last:border-r-0 group hover:bg-gray-100/50 dark:hover:bg-gray-800/30 transition-colors">
              <div className="w-1.5 h-1.5 shrink-0 rounded-full bg-accent group-hover:scale-125 transition-transform" />
              <span className="text-[12px] sm:text-[13px] md:text-[11px] xl:text-xs font-body text-gray-700 dark:text-gray-300 font-medium leading-snug">
                {badge}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SpecificationDriven;
