import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import TaglineSection from '@/components/TaglineSection';
import TeamSection from '@/components/TeamSection';
import IndustriesSection from '@/components/IndustriesSection';
import ServicesSection from '@/components/ServicesSection';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <HeroSection />
      <div className="py-16"></div>
      <TaglineSection />
      <div className="py-16"></div>
      <TeamSection />
      <div className="py-16"></div>
      <IndustriesSection />
      <div className="py-16"></div>
      <ServicesSection />
      <div className="py-16"></div>
      <Footer />
    </div>
  );
};

export default Index;
