import { cmsContent } from '@/lib/cms';

const TaglineSection = () => {
  const values = [
    {
      title: "Efficient Professionals",
      description: "We are organised, competent and resourceful. We do what we say we're going to do every time."
    },
    {
      title: "Obsessive Experts", 
      description: "We are CX experts. We constantly crave CRM theory, insights, technology and experience."
    },
    {
      title: "Psychological Safety",
      description: "Everyone in our team feels safe to take risks, voice their opinion and ask judgement-free questions."
    },
    {
      title: "Value Creators",
      description: "We deliver and demonstrate outstanding value in everything we do across clients, partners, customers and industry."
    }
  ];

  return (
    <section className="py-28 bg-gradient-accent">
      <div className="container mx-auto px-6">
        {/* Main Tagline */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-8 font-sarabun">
            {cmsContent.tagline.text}
          </h2>
        </div>

        {/* Values Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {values.map((value, index) => (
            <div 
              key={index}
              className="text-center group hover:transform hover:scale-105 transition-all duration-300"
            >
              <h3 className="text-lg md:text-xl font-bold text-white mb-4 group-hover:text-golden-yellow transition-colors duration-300 font-sarabun">
                {value.title}
              </h3>
              <p className="text-sm md:text-base text-white/90 leading-relaxed font-sarabun">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TaglineSection;