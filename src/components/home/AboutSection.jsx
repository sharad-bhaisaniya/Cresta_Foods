import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const AboutSection = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const stats = [
    { number: '6', title: 'EXPORT PRODUCTS', desc: 'Guar Gum (Food & Industrial), Guar Meal Korma & Churi, Dehydrated White, Red & Pink Onions' },
    { number: '80%', title: "INDIA'S GUAR SHARE", desc: "India produces over 80% of world guar supply. We source from its heartland — Rajasthan's guar belt" },
    { number: '12+', title: 'GLOBAL MARKETS', desc: 'Our products reach importers across the US, EU, Middle East, South East Asia, Australia and Africa' },
    { number: '100%', title: 'PRE-SHIP TESTED', desc: 'Every consignment independently lab-tested before dispatch. Full Certificate of Analysis with every order' },
  ];

  return (
    <section
      ref={ref}
      className="relative bg-white dark:bg-gray-900 overflow-hidden"
      style={{ padding: '100px 6%' }}
    >
      <div className="w-full mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center"
        >
          {/* Left Column - Content */}
          <div className="flex flex-col">
            {/* Eyebrow */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-[1px] bg-accent"></div>
              <span className="text-accent text-[10px] sm:text-[11px] font-bold tracking-[0.2em] uppercase font-body">
                About Cresta Foods
              </span>
            </div>

            {/* Main Heading */}
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] xl:text-[3.5rem] text-[#1a2332] dark:text-white leading-[1.15] mb-8 font-normal">
              Your Global Trade & <br className="hidden md:block" />
              Sourcing Partner from India
            </h2>

            {/* Text Paragraphs */}
            <div className="space-y-6 mb-8 text-gray-600 dark:text-gray-400 text-[13px] sm:text-sm md:text-[15px] font-body leading-relaxed md:leading-[1.8]">
              <p>
                Cresta Foods is an <strong className="font-medium text-gray-800 dark:text-gray-200">international trade and sourcing company</strong> headquartered in Indore, Madhya Pradesh, central India's commercial capital, strategically positioned at the heart of the country's most productive agricultural zones.
              </p>
              <p>
                From the <strong className="font-medium text-gray-800 dark:text-gray-200">guar fields of Rajasthan</strong>, we supply Food Grade Guar Gum Powder, Industrial Grade Guar Gum Powder, Guar Meal Korma, and Guar Meal Churi, high performance hydrocolloids and protein rich feed ingredients trusted by food processors, industrial manufacturers, and livestock feed formulators worldwide. From the <strong className="font-medium text-gray-800 dark:text-gray-200">onion processing belts of Gujarat and Madhya Pradesh</strong>, we supply Dehydrated White, Red, and Pink Onions, shelf stable, flavour rich ingredients essential to global food manufacturing.
              </p>
              <p>
                Our strength lies in our sourcing rigour. We work directly with carefully selected, audited production facilities, ensuring that every consignment leaving India under the Cresta Foods name meets the exact specification, safety standard, and quality expectation of the most demanding international buyers.
              </p>
            </div>

            {/* Quote Block */}
            <div className="bg-[#fcf9f2] dark:bg-gray-800/50 border-l-[3px] border-[#c8922a] py-5 pl-6 pr-4 md:py-6 md:pl-8 md:pr-6 mt-4">
              <p className="italic text-gray-500 dark:text-gray-400 text-[13px] sm:text-sm md:text-[15px] leading-relaxed font-heading">
                "We are fully accountable for every product we ship. You always know its origin, its test results, and the facility it came from. No ambiguity, no gaps in the chain."
              </p>
            </div>
          </div>

          {/* Right Column - Stats Grid */}
          <div className="w-full pt-8 lg:pt-0">
            <div className="w-full">
              <div className="grid grid-cols-2">
                
                {/* Stat 1 */}
                <div className="group relative p-3 sm:p-6 lg:p-8 pb-6 sm:pb-10 lg:pb-12 border-b border-r border-gray-100 dark:border-gray-800">
                  <div className="absolute top-0 left-0 w-full h-[2px] bg-[#c8922a] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left z-10" />
                  <div className="font-heading text-[2.2rem] sm:text-[2.5rem] lg:text-[2.75rem] text-[#c8922a] font-normal mb-2 sm:mb-3 leading-none">
                    {stats[0].number}
                  </div>
                  <h4 className="text-[10px] sm:text-[11px] font-bold tracking-widest text-[#1a2332] dark:text-white uppercase mb-2 sm:mb-3 font-body">
                    {stats[0].title}
                  </h4>
                  <p className="text-[12px] sm:text-[13px] text-gray-400 dark:text-gray-500 leading-relaxed font-body pr-1 sm:pr-4">
                    {stats[0].desc}
                  </p>
                </div>

                {/* Stat 2 */}
                <div className="group relative p-3 sm:p-6 lg:p-8 pb-6 sm:pb-10 lg:pb-12 border-b border-gray-100 dark:border-gray-800">
                  <div className="absolute top-0 left-0 w-full h-[2px] bg-[#c8922a] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left z-10" />
                  <div className="font-heading text-[2.2rem] sm:text-[2.5rem] lg:text-[2.75rem] text-[#c8922a] font-normal mb-2 sm:mb-3 leading-none">
                    {stats[1].number}
                  </div>
                  <h4 className="text-[10px] sm:text-[11px] font-bold tracking-widest text-[#1a2332] dark:text-white uppercase mb-2 sm:mb-3 font-body">
                    {stats[1].title}
                  </h4>
                  <p className="text-[12px] sm:text-[13px] text-gray-400 dark:text-gray-500 leading-relaxed font-body pr-1 sm:pr-4">
                    {stats[1].desc}
                  </p>
                </div>

                {/* Stat 3 */}
                <div className="group relative p-3 sm:p-6 lg:p-8 pt-6 sm:pt-10 lg:pt-12 border-r border-gray-100 dark:border-gray-800">
                  <div className="absolute top-0 left-0 w-full h-[2px] bg-[#c8922a] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left z-10" />
                  <div className="font-heading text-[2.2rem] sm:text-[2.5rem] lg:text-[2.75rem] text-[#c8922a] font-normal mb-2 sm:mb-3 leading-none">
                    {stats[2].number}
                  </div>
                  <h4 className="text-[10px] sm:text-[11px] font-bold tracking-widest text-[#1a2332] dark:text-white uppercase mb-2 sm:mb-3 font-body">
                    {stats[2].title}
                  </h4>
                  <p className="text-[12px] sm:text-[13px] text-gray-400 dark:text-gray-500 leading-relaxed font-body pr-1 sm:pr-4">
                    {stats[2].desc}
                  </p>
                </div>

                {/* Stat 4 */}
                <div className="group relative p-3 sm:p-6 lg:p-8 pt-6 sm:pt-10 lg:pt-12">
                  <div className="absolute top-0 left-0 w-full h-[2px] bg-[#c8922a] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left z-10" />
                  <div className="font-heading text-[2.2rem] sm:text-[2.5rem] lg:text-[2.75rem] text-[#c8922a] font-normal mb-2 sm:mb-3 leading-none">
                    {stats[3].number}
                  </div>
                  <h4 className="text-[10px] sm:text-[11px] font-bold tracking-widest text-[#1a2332] dark:text-white uppercase mb-2 sm:mb-3 font-body">
                    {stats[3].title}
                  </h4>
                  <p className="text-[12px] sm:text-[13px] text-gray-400 dark:text-gray-500 leading-relaxed font-body pr-1 sm:pr-4">
                    {stats[3].desc}
                  </p>
                </div>

              </div>
            </div>
          </div>

        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
