import { useState, useEffect } from 'react';
import { cmsContent } from '@/lib/cms';
import heroBusiness from '@/assets/hero-business.jpg';
import heroCollaboration from '@/assets/hero-collaboration.jpg';
import heroTechnology from '@/assets/hero-technology.jpg';

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const heroImages = [
    { src: heroBusiness, alt: 'Business Strategy & Collaboration' },
    { src: heroCollaboration, alt: 'Professional Team Collaboration' },
    { src: heroTechnology, alt: 'Advanced Technology Solutions' },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image Carousel */}
      <div className="absolute inset-0">
        {heroImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={image.src}
              alt={image.alt}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-hero" />
          </div>
        ))}
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 container mx-auto px-6 text-center text-white">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-8 leading-tight font-sarabun">
            {cmsContent.hero.title.part1} <span className="text-golden-yellow">{cmsContent.hero.title.advisors}</span>,{' '}
            <span className="text-bright-purple">{cmsContent.hero.title.architects}</span>,{' '}
            <span className="text-golden-yellow">{cmsContent.hero.title.implementors}</span> and{' '}
            <span className="text-bright-purple">{cmsContent.hero.title.problemSolvers}</span>
          </h1>
          
          <div className="text-lg md:text-xl lg:text-2xl leading-relaxed mb-12 max-w-3xl mx-auto font-sarabun">
            <p className="mb-6">
              {cmsContent.hero.subtitle}
            </p>
            <p className="text-golden-yellow font-semibold">
              {cmsContent.hero.highlight}
            </p>
          </div>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3 z-10">
        {heroImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide 
                ? 'bg-golden-yellow scale-125' 
                : 'bg-white/50 hover:bg-white/75'
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSection;