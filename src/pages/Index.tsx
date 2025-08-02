import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import TaglineSection from '@/components/TaglineSection';
import TeamSection from '@/components/TeamSection';
import IndustriesSection from '@/components/IndustriesSection';
import ServicesSection from '@/components/ServicesSection';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen w-full flex flex-col overflow-x-hidden">
      <Navigation />
      <main className="flex-1 w-full">
        <HeroSection />
        <TaglineSection />
        <TeamSection />
        <IndustriesSection />
        <ServicesSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
