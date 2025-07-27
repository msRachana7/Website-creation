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
    <section className="py-24 bg-gradient-accent">
      <div className="container mx-auto px-6">
        {/* Main Tagline */}
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-8 font-sarabun">
            Amplify your outcomes
          </h2>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto font-sarabun font-light">
            Transforming businesses through innovative solutions and exceptional expertise
          </p>
        </div>

        {/* Values Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 max-w-7xl mx-auto">
          {values.map((value, index) => (
            <div 
              key={index}
              className="text-center group hover:transform hover:scale-105 transition-all duration-500 p-6 rounded-2xl hover:bg-white/5 backdrop-blur-sm"
            >
              <h3 className="text-xl font-bold text-white mb-6 group-hover:text-golden-yellow transition-colors duration-300 font-sarabun">
                {value.title}
              </h3>
              <p className="text-white/90 leading-relaxed font-sarabun font-light">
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