import HeroSection from '../components/home/HeroSection';
import ServicesSection from '../components/home/ServicesSection';
import AboutSection from '../components/home/AboutSection';
import HowItWorksSection from '../components/home/HowItWorksSection';
import WhyChooseUsSection from '../components/home/WhyChooseUsSection';
import PartnerSection from '../components/home/PartnerSection';
import StatsSection from '../components/home/StatsSection';

/**
 * Main BE.OKPAY Homepage composing all core landing sections.
 */
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <AboutSection />
      <HowItWorksSection />
      <WhyChooseUsSection />
      <PartnerSection />
      <StatsSection />
    </>
  );
}
