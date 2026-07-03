import HeroSlider from '../components/home/HeroSlider';
import SpecificationDriven from '../components/home/SpecificationDriven';
import AboutSection from '../components/home/AboutSection';
import GlobalDemand from '../components/home/GlobalDemand';
import StaticMapSection from '../components/home/StaticMapSection';
import CrestaFoodsGroup from '../components/home/CrestaFoodsGroup';
import VideoSection from '../components/home/VideoSection';
import StatisticsSection from '../components/home/StatisticsSection';
import Certifications from '../components/home/Certifications';
import ManufacturingPlants from '../components/home/ManufacturingPlants';
import AlternativeSection from '../components/home/AlternativeSection';
import ContactCTA from '../components/home/ContactCTA';

const Home = () => {
  return (
    <>
      <title>Cresta Foods | Premium Guar Gum & Dehydrated Onion Exporters from India</title>
      <HeroSlider />

      <SpecificationDriven />

      <AboutSection />
      {/* <GlobalDemand /> */}
      <StaticMapSection />
      <AlternativeSection />
      <VideoSection />
      <StatisticsSection />
      {/* <CrestaFoodsGroup /> */}
      {/* <Certifications /> */}
      <ManufacturingPlants />
      <ContactCTA />
    </>
  );
};

export default Home;
