import { useState, useEffect } from 'react';
import heroAutomotive from '@/assets/hero-automotive.jpg';
import heroFinance from '@/assets/hero-finance.jpg';
import heroHealthcare from '@/assets/hero-healthcare-new.jpg';

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const heroImages = [
    { src: heroAutomotive, alt: 'Automotive Industry Solutions' },
    { src: heroFinance, alt: 'Financial Services & Banking' },
    { src: heroHealthcare, alt: 'Healthcare Technology Solutions' },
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
        <div className="max-w-5xl mx-auto">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-10 leading-tight font-sarabun">
            We are <span className="text-golden-yellow">Advisors</span>,{' '}
            <span className="text-medium-purple">Architects</span>,{' '}
            <span className="text-golden-yellow">Implementors</span> and{' '}
            <span className="text-medium-purple">Problem Solvers</span>
          </h1>
          
          <div className="text-lg md:text-xl lg:text-2xl leading-relaxed mb-12 max-w-4xl mx-auto font-sarabun">
            <p className="mb-8 font-light text-white/95">
              Our customers have engaged in business to technology definitions, market scan and selection, 
              draw blueprints, create and drive transformation initiatives through to managed services 
              for all aspects of CRM & Digital investments.
            </p>
            <p className="text-golden-yellow font-semibold text-xl md:text-2xl">
              We put all our enterprise experience & learnings to full use and deliver exceptional business outcomes!
            </p>
          </div>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex space-x-4 z-10">
        {heroImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-4 h-4 rounded-full transition-all duration-500 shadow-soft ${
              index === currentSlide 
                ? 'bg-golden-yellow scale-125 shadow-accent' 
                : 'bg-white/60 hover:bg-white/80 hover:scale-110'
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSection;