import { useState, useEffect } from 'react';
import { websiteContent } from '@/data/cms';
import heroProfessionalTeam from '@/assets/hero-professional-team.jpg';
import heroFintech from '@/assets/hero-fintech.jpg';
import heroHealthtech from '@/assets/hero-healthtech.jpg';

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const heroImages = [
    { src: heroProfessionalTeam, alt: websiteContent.hero.images[0].alt },
    { src: heroFintech, alt: websiteContent.hero.images[1].alt },
    { src: heroHealthtech, alt: websiteContent.hero.images[2].alt },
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
          <h1 className="mb-8">
            {websiteContent.hero.title.prefix}{' '}
            {websiteContent.hero.title.highlights.map((highlight, index) => (
              <span key={index}>
                <span className={`text-${highlight.color}`}>{highlight.text}</span>
                {index < websiteContent.hero.title.highlights.length - 1 ? ', ' : ''}
                {index === websiteContent.hero.title.highlights.length - 2 ? ' and ' : ''}
              </span>
            ))}
          </h1>
          
          <div className="text-lead mb-12 max-w-3xl mx-auto space-y-6">
            <p className="text-body">
              {websiteContent.hero.description[0]}
            </p>
            <p className="text-golden-yellow font-semibold">
              {websiteContent.hero.description[1]}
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