import React, { useRef, useEffect } from 'react';
import { motion, scale } from 'framer-motion';
import { Link, useSearchParams } from 'react-router-dom';
import domtoimage from 'dom-to-image-more';
import jsPDF from 'jspdf';
import {
  CheckCircle2,
  Droplets,
  Wrench,
  Pill,
  Wheat,
  Dog,
  UtensilsCrossed,
  ChefHat,
  Coffee,
  Baby,
  ArrowUpRight
} from 'lucide-react';
// Import local Application Platform images
import animalFeed from '../assets/images/application-platform/animal-feed.png';
import babyFood from '../assets/images/application-platform/baby-food.png';
import foodBeverage from '../assets/images/application-platform/food-beverage.png';
import foodCatering from '../assets/images/application-platform/food-catering.png';
import foodOnion from '../assets/images/application-platform/food-onion.png';
import oilGasIndustrial from '../assets/images/application-platform/oil-gas-industrial.png';
import petFood from '../assets/images/application-platform/pet-food.png';
import pharmaceuticals from '../assets/images/application-platform/pharmaceuticals.png';
import seasoningSpices from '../assets/images/application-platform/seasoning-spices.png';


const ApplicationPlatforms = () => {
  const contentRef = useRef(null);
  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    if (searchParams.get('download') === 'true') {
      const generatePdf = async () => {
        try {
          if (!contentRef.current) return;
          const element = contentRef.current;

          // Use dom-to-image-more to bypass modern CSS parsing issues (like oklab)
          const dataUrl = await domtoimage.toPng(element, {
            quality: 0.95,
            bgcolor: '#ffffff'
          });

          const pdf = new jsPDF({
            orientation: 'portrait',
            unit: 'px',
            format: [element.offsetWidth, element.offsetHeight]
          });

          pdf.addImage(dataUrl, 'PNG', 0, 0, element.offsetWidth, element.offsetHeight);
          pdf.save('Application_Platforms.pdf');

          // clear search params
          setSearchParams({});
        } catch (error) {
          console.error('Error generating PDF:', error);
          alert('Could not generate PDF.');
        }
      };

      // Slight delay to allow full render and images to load
      const timer = setTimeout(() => {
        generatePdf();
      }, 800);

      return () => clearTimeout(timer);
    }
  }, [searchParams, setSearchParams]);

  return (
    <>
      <title>Application Platforms | Cresta Foods - Guar Gum & Onion Uses</title>

      {/* Content wrapper for PDF */}
      <div ref={contentRef} className="bg-white dark:bg-gray-900 pb-10">

        {/* Hero */}
        <section className="relative h-48 sm:h-[40vh] min-h-[250px] overflow-hidden flex items-end">
          <img
            src="https://images.unsplash.com/photo-1547592180-85f173990554?w=1920&q=80"
            alt="Application Platforms"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gray-900/40 dark:bg-gray-900/60" />
          <div className="relative z-10 w-full max-w-[1280px] mx-auto px-4 lg:px-8 pb-6 sm:pb-10">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <div className="flex items-center gap-2 text-[10px] sm:text-[11px] font-heading font-bold uppercase tracking-widest text-gray-300 flex-wrap">
                <Link to="/" className="hover:text-white transition-colors">Home</Link>
                <span className="text-gray-500">/</span>
                <span className="text-white">Application Platforms</span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Main Intro */}
        <section className="py-12 sm:py-20 bg-gray-50 dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800">
          <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-4xl">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-10 h-[1px] bg-accent"></div>
                <p className="text-accent text-[11px] font-bold tracking-[0.2em] uppercase">Application Platforms</p>
              </div>
              <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl text-gray-900 dark:text-white leading-[1.1] mb-8">
                From Functional Specification to Finished Formulation
              </h1>
              <p className="text-gray-700 dark:text-gray-300 text-lg md:text-xl font-medium mb-6">
                We don't sell commodities. We supply documented ingredients engineered for specific performance in food, industrial, and feed systems. Select your platform below to see critical parameters, compliance needs, and documentation packs.
              </p>
              <p className="text-gray-600 dark:text-gray-400 text-[14px] md:text-[15px] leading-relaxed mb-6">
                Understanding the end application is essential to selecting the right product, specification, and packaging format. Our team works closely with importers, distributors, processors, and manufacturers to provide products that align with their operational and market requirements.
              </p>
              <p className="text-primary-600 dark:text-primary-400 font-bold text-[15px] tracking-wide">
                Tell us your end-use. We match the grade, the micro spec, and the paperwork.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Guar Products Section */}
        <section className="py-16 sm:py-24 bg-white dark:bg-gray-800">
          <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mb-14">
              <h2 className="font-heading text-4xl md:text-5xl text-[#0b1b36] dark:text-white mb-4 tracking-wide font-normal">GUAR PRODUCTS</h2>
              <p className="text-[#64748b] dark:text-gray-400 text-[11px] md:text-[12px] font-bold uppercase tracking-[0.2em]">
                GUAR GUM POWDER (FOOD & INDUSTRIAL) · GUAR MEAL KORMA · GUAR MEAL CHURI
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              {/* Card 1 */}
              <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 hover:-translate-y-1 transition-all duration-300 group overflow-hidden flex flex-col">
                <div className="h-48 w-full overflow-hidden relative">
                  <img src={foodBeverage} alt="Food & Beverage Manufacturing" className="w-full h-full object-cover scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6 sm:p-8 flex-1 flex flex-col">
                  <Droplets className="w-8 h-8 text-primary-600 dark:text-primary-400 mb-5" />
                  <h3 className="font-heading text-xl md:text-2xl text-gray-900 dark:text-white mb-3">Food & Beverage Manufacturing</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-[13px] md:text-[14px] leading-relaxed mb-5 flex-1">
                    Dairy products, sauces, dressings, baked goods, soups, ice cream, and gluten-free foods - guar gum is used as a thickener, stabiliser, and binder. It improves texture, extends shelf life, and can replace fat in lower-calorie formulations.
                  </p>
                  <div className="bg-white dark:bg-gray-800 px-4 py-3 rounded-lg text-[12px] md:text-[13px] font-medium text-gray-800 dark:text-gray-200 border border-gray-100 dark:border-gray-700 mt-auto">
                    <span className="text-primary-600 dark:text-primary-400 font-bold mr-2">Product:</span> Food Grade Guar Gum Powder
                  </div>
                </div>
              </div>

              {/* Card 2 */}
              <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 hover:-translate-y-1 transition-all duration-300 group overflow-hidden flex flex-col">
                <div className="h-48 w-full overflow-hidden relative">
                  <img src={oilGasIndustrial} alt="Oil & Gas / Industrial" className="w-full h-full object-cover scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6 sm:p-8 flex-1 flex flex-col">
                  <Wrench className="w-8 h-8 text-primary-600 dark:text-primary-400 mb-5" />
                  <h3 className="font-heading text-xl md:text-2xl text-gray-900 dark:text-white mb-3">Oil & Gas / Industrial</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-[13px] md:text-[14px] leading-relaxed mb-5 flex-1">
                    Used in oil drilling fluids and hydraulic fracturing to thicken, stabilise, and control fluid loss. Also widely used in paper manufacturing, textile printing, and mining operations.
                  </p>
                  <div className="bg-white dark:bg-gray-800 px-4 py-3 rounded-lg text-[12px] md:text-[13px] font-medium text-gray-800 dark:text-gray-200 border border-gray-100 dark:border-gray-700 mt-auto">
                    <span className="text-primary-600 dark:text-primary-400 font-bold mr-2">Product:</span> Industrial Grade Guar Gum Powder
                  </div>
                </div>
              </div>

              {/* Card 3 */}
              <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 hover:-translate-y-1 transition-all duration-300 group overflow-hidden flex flex-col">
                <div className="h-48 w-full overflow-hidden relative">
                  <img src={pharmaceuticals} alt="Pharmaceuticals & Nutraceuticals" className="w-full h-full object-cover scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6 sm:p-8 flex-1 flex flex-col">
                  <Pill className="w-8 h-8 text-primary-600 dark:text-primary-400 mb-5" />
                  <h3 className="font-heading text-xl md:text-2xl text-gray-900 dark:text-white mb-3">Pharmaceuticals & Nutraceuticals</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-[13px] md:text-[14px] leading-relaxed mb-5 flex-1">
                    Guar gum acts as a tablet binder and helps control the release of active ingredients. Also used in dietary supplements and fibre-enriched products due to its high soluble fibre content.
                  </p>
                  <div className="bg-white dark:bg-gray-800 px-4 py-3 rounded-lg text-[12px] md:text-[13px] font-medium text-gray-800 dark:text-gray-200 border border-gray-100 dark:border-gray-700 mt-auto">
                    <span className="text-primary-600 dark:text-primary-400 font-bold mr-2">Product:</span> Food Grade Guar Gum Powder
                  </div>
                </div>
              </div>

              {/* Card 4 */}
              <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 hover:-translate-y-1 transition-all duration-300 group overflow-hidden flex flex-col">
                <div className="h-48 w-full overflow-hidden relative">
                  <img src={animalFeed} alt="Animal Feed & Livestock Nutrition" className="w-full h-full object-cover scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6 sm:p-8 flex-1 flex flex-col">
                  <Wheat className="w-8 h-8 text-primary-600 dark:text-primary-400 mb-5" />
                  <h3 className="font-heading text-xl md:text-2xl text-gray-900 dark:text-white mb-3">Animal Feed & Livestock Nutrition</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-[13px] md:text-[14px] leading-relaxed mb-5 flex-1">
                    Guar Meal is a high-protein feed ingredient used by poultry, dairy, swine, and aquaculture producers. Korma (roasted) offers higher protein and better digestibility. Churi (unroasted) provides a balanced energy-protein option for blended feeds.
                  </p>
                  <div className="bg-white dark:bg-gray-800 px-4 py-3 rounded-lg text-[12px] md:text-[13px] font-medium text-gray-800 dark:text-gray-200 border border-gray-100 dark:border-gray-700 mt-auto">
                    <span className="text-primary-600 dark:text-primary-400 font-bold mr-2">Products:</span> Guar Meal Korma · Guar Meal Churi
                  </div>
                </div>
              </div>

              {/* Card 5 - Full Width */}
              <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 hover:-translate-y-1 transition-all duration-300 group overflow-hidden flex flex-col md:col-span-2">
                <div className="h-56 md:h-64 w-full overflow-hidden relative">
                  <img src={petFood} alt="Pet Food Manufacturing" className="w-full h-full object-cover scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6 sm:p-8 flex-1 flex flex-col">
                  <Dog className="w-8 h-8 text-primary-600 dark:text-primary-400 mb-5" />
                  <h3 className="font-heading text-xl md:text-2xl text-gray-900 dark:text-white mb-3">Pet Food Manufacturing</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-[13px] md:text-[14px] leading-relaxed mb-5 flex-1">
                    Guar gum is used in wet and dry pet food as a natural thickener and binder. Guar Meal provides a high-protein, high-fibre ingredient for dry pet food formulations.
                  </p>
                  <div className="bg-white dark:bg-gray-800 px-4 py-3 rounded-lg text-[12px] md:text-[13px] font-medium text-gray-800 dark:text-gray-200 border border-gray-100 dark:border-gray-700 mt-auto self-start">
                    <span className="text-primary-600 dark:text-primary-400 font-bold mr-2">Products:</span> Food Grade Guar Gum Powder · Guar Meal
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Onion Products Section */}
        <section className="py-16 sm:py-24 bg-gray-50 dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800">
          <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mb-14">
              <h2 className="font-heading text-4xl md:text-5xl text-[#0b1b36] dark:text-white mb-4 tracking-wide font-normal">DEHYDRATED ONIONS</h2>
              <p className="text-[#64748b] dark:text-gray-400 text-[11px] md:text-[12px] font-bold uppercase tracking-[0.2em]">
                WHITE ONION · RED ONION · PINK ONION - FLAKES, MINCED, GRANULES, POWDER
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              {/* Onion Card 1 */}
              <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 hover:-translate-y-1 transition-all duration-300 shadow-sm group overflow-hidden flex flex-col">
                <div className="h-48 w-full overflow-hidden relative">
                  <img src={foodOnion} alt="Processed Food & Ready Meals" className="w-full h-full object-cover scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6 sm:p-8 flex-1 flex flex-col">
                  <UtensilsCrossed className="w-8 h-8 text-amber-500 mb-5" />
                  <h3 className="font-heading text-xl md:text-2xl text-gray-900 dark:text-white mb-3">Processed Food & Ready Meals</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-[13px] md:text-[14px] leading-relaxed mb-5 flex-1">
                    Dehydrated onions go into soups, sauces, pasta, ready meals, frozen foods, and canned products. They deliver consistent flavour, long shelf life, and reduced preparation cost compared to fresh onion.
                  </p>
                  <div className="bg-gray-50 dark:bg-gray-900 px-4 py-3 rounded-lg text-[12px] md:text-[13px] font-medium text-gray-800 dark:text-gray-200 border border-gray-100 dark:border-gray-800 mt-auto">
                    <span className="text-amber-600 dark:text-amber-500 font-bold mr-2">Products:</span> White Onion Flakes, Minced, Granules · Red Onion Powder
                  </div>
                </div>
              </div>

              {/* Onion Card 2 */}
              <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 hover:-translate-y-1 transition-all duration-300 shadow-sm group overflow-hidden flex flex-col">
                <div className="h-48 w-full overflow-hidden relative">
                  <img src={seasoningSpices} alt="Seasonings, Spice Blends & Snacks" className="w-full h-full object-cover scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6 sm:p-8 flex-1 flex flex-col">
                  <Coffee className="w-8 h-8 text-amber-500 mb-5" />
                  <h3 className="font-heading text-xl md:text-2xl text-gray-900 dark:text-white mb-3">Seasonings, Spice Blends & Snacks</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-[13px] md:text-[14px] leading-relaxed mb-5 flex-1">
                    Onion powder and granules are core ingredients in dry seasoning mixes, spice blends, and snack coatings. Used extensively by seasoning houses, crisp manufacturers, and flavour companies worldwide.
                  </p>
                  <div className="bg-gray-50 dark:bg-gray-900 px-4 py-3 rounded-lg text-[12px] md:text-[13px] font-medium text-gray-800 dark:text-gray-200 border border-gray-100 dark:border-gray-800 mt-auto">
                    <span className="text-amber-600 dark:text-amber-500 font-bold mr-2">Products:</span> White & Pink Onion Powder · Red Onion Granules
                  </div>
                </div>
              </div>

              {/* Onion Card 3 */}
              <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 hover:-translate-y-1 transition-all duration-300 shadow-sm group overflow-hidden flex flex-col">
                <div className="h-48 w-full overflow-hidden relative">
                  <img src={foodCatering} alt="Foodservice & Catering" className="w-full h-full object-cover scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6 sm:p-8 flex-1 flex flex-col">
                  <ChefHat className="w-8 h-8 text-amber-500 mb-5" />
                  <h3 className="font-heading text-xl md:text-2xl text-gray-900 dark:text-white mb-3">Foodservice & Catering</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-[13px] md:text-[14px] leading-relaxed mb-5 flex-1">
                    Large-scale catering, restaurant chains, and institutional kitchens use dehydrated onions for consistent flavour delivery and ease of storage. No chopping, no waste, no variation in strength.
                  </p>
                  <div className="bg-gray-50 dark:bg-gray-900 px-4 py-3 rounded-lg text-[12px] md:text-[13px] font-medium text-gray-800 dark:text-gray-200 border border-gray-100 dark:border-gray-800 mt-auto">
                    <span className="text-amber-600 dark:text-amber-500 font-bold mr-2">Products:</span> White Onion Minced & Flakes · Red Onion Slices
                  </div>
                </div>
              </div>

              {/* Onion Card 4 */}
              <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 hover:-translate-y-1 transition-all duration-300 shadow-sm group overflow-hidden flex flex-col">
                <div className="h-48 w-full overflow-hidden relative">
                  <img src={babyFood} alt="Baby Food & Health Food" className="w-full h-full object-cover scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6 sm:p-8 flex-1 flex flex-col">
                  <Baby className="w-8 h-8 text-amber-500 mb-5" />
                  <h3 className="font-heading text-xl md:text-2xl text-gray-900 dark:text-white mb-3">Baby Food & Health Food</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-[13px] md:text-[14px] leading-relaxed mb-5 flex-1">
                    Mild white onion powder is used in baby food and health food products where natural flavouring with low microbial content is required. Available with full microbiological testing per batch.
                  </p>
                  <div className="bg-gray-50 dark:bg-gray-900 px-4 py-3 rounded-lg text-[12px] md:text-[13px] font-medium text-gray-800 dark:text-gray-200 border border-gray-100 dark:border-gray-800 mt-auto">
                    <span className="text-amber-600 dark:text-amber-500 font-bold mr-2">Product:</span> White Onion Powder (fine grade)
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Support Checklist */}
        <section className="py-16 sm:py-24 bg-white dark:bg-gray-800 border-t border-gray-100 dark:border-gray-800">
          <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
            <div className="text-center mb-12 sm:mb-16">
              <p className="text-primary-600 dark:text-primary-400 text-[11px] font-bold uppercase tracking-[0.2em] mb-4">
                SUPPORT & LOGISTICS
              </p>
              <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-[#0b1b36] dark:text-white font-normal tracking-wide uppercase">
                CAN WE SUPPORT YOUR REQUIREMENTS?
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 lg:gap-x-20 max-w-5xl mx-auto">
              {[
                "Certificate of Analysis (COA) provided with every shipment",
                "Pre-shipment samples available before you commit to an order",
                "Custom packaging, private labelling, and specific mesh sizes on request",
                "Full export documents - phytosanitary, COO, invoice, packing list",
                "FSSAI, ISO 22000, HACCP, and Halal-certified supply partners",
                "Flexible Incoterms - FOB, CIF, CFR - from Mundra Port, India"
              ].map((item, i) => (
                <div key={i} className="flex gap-4 items-start">
                  <CheckCircle2 className="w-6 h-6 text-primary-600 dark:text-primary-400 flex-shrink-0 mt-0.5" />
                  <p className="text-gray-700 dark:text-gray-300 text-[14px] md:text-[15px] leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        {/* CTA */}
        <section className="relative overflow-hidden py-10 sm:py-16 bg-white dark:bg-gray-800 border-t border-gray-100 dark:border-gray-800 shadow-[0_-10px_30px_-15px_rgba(0,0,0,0.05)]">
          {/* Background glow effects for dark mode */}
          <div className="absolute top-1/2 left-1/2 w-[600px] h-[600px] bg-primary-500/5 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2 pointer-events-none hidden dark:block" />

          <div className="relative z-10 max-w-[1280px] mx-auto px-4 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-gray-50 dark:bg-gray-900 border border-transparent dark:border-gray-700 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)] dark:shadow-none rounded-xl p-8 sm:p-12"
            >
              <h2 className="font-heading text-2xl md:text-3xl text-gray-900 dark:text-white mb-4">
                Not sure which product fits your application?
              </h2>
              <p className="text-gray-600 dark:text-gray-400 text-[13px] md:text-[15px] leading-relaxed mb-8 max-w-2xl mx-auto">
                Tell us what you make. We'll tell you exactly which product and grade suits you - with a sample and a quote, usually within 24 hours.
              </p>
              <div className="flex justify-center">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary-700 text-white font-bold rounded-lg hover:bg-primary-800 transition-all shadow-md shadow-primary-700/20 text-[12px] md:text-[13px] uppercase tracking-widest"
                >
                  Tell us your application <ArrowUpRight className="w-[14px] h-[14px]" />
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default ApplicationPlatforms;