import { useState, useEffect } from 'react';
import heroCars from '@/assets/hero-cars.jpg';
import heroBanking from '@/assets/hero-banking.jpg';
import heroHealthcare from '@/assets/hero-healthcare.jpg';

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const heroImages = [
    { src: heroCars, alt: 'Smart Transport Solutions' },
    { src: heroBanking, alt: 'Digital Banking Solutions' },
    { src: heroHealthcare, alt: 'Healthcare Technology' },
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
          <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
            We are <span className="text-golden-yellow">Advisors</span>,{' '}
            <span className="text-bright-purple">Architects</span>,{' '}
            <span className="text-golden-yellow">Implementors</span> and{' '}
            <span className="text-bright-purple">Problem Solvers</span>
          </h1>
          
          <div className="text-xl md:text-2xl leading-relaxed mb-12 max-w-3xl mx-auto">
            <p className="mb-6">
              Our customers have engaged in business to technology definitions, market scan and selection, 
              draw blueprints, create and drive transformation initiatives through to managed services 
              for all aspects of CRM & Digital investments.
            </p>
            <p className="text-golden-yellow font-semibold">
              We put all our enterprise experience & learnings to full use and deliver exceptional business outcomes!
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