import { ArrowRight, CheckCircle } from 'lucide-react';

const ServicesSection = () => {
  const serviceCards = [
    {
      title: "Strategy & Advisory",
      description: "Blueprint your strategic programs with our end-to-end experience",
      features: ["Market Analysis", "Technology Selection", "Roadmap Planning"]
    },
    {
      title: "Delivery Services", 
      description: "Results-driven hybrid delivery model combining local and global expertise",
      features: ["Implementation", "Integration", "Change Management"]
    },
    {
      title: "Managed Services",
      description: "Ongoing optimization and support for your CRM and digital investments", 
      features: ["24/7 Support", "Performance Monitoring", "Continuous Improvement"]
    },
    {
      title: "Product Development",
      description: "Custom solutions tailored to your unique business requirements",
      features: ["Custom Applications", "API Development", "Data Solutions"]
    }
  ];

  const deliveryServices = [
    "IMPLEMENTATION",
    "INTEGRATION", 
    "DATA STRATEGY",
    "CHANGE MANAGEMENT"
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        {/* Service Cards Grid */}
        <div className="mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-foreground mb-16">
            Explore What We Do
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {serviceCards.map((service, index) => (
              <div 
                key={index}
                className="group bg-card rounded-xl p-8 shadow-lg hover:shadow-brand transition-all duration-300 hover:-translate-y-2 border border-border"
              >
                <div className="h-48 bg-gradient-primary rounded-lg mb-6 flex items-center justify-center">
                  <span className="text-white text-lg font-semibold">
                    {service.title}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-card-foreground mb-4">
                  {service.title}
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-accent mr-2 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Detailed Services Section */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <h3 className="text-3xl font-bold text-foreground mb-8 leading-tight">
              Leverage our <span className="text-accent">END to END</span> experience gained across the years 
              delivering many complex programs across the clouds to blueprint your strategic programs
            </h3>
            <p className="text-xl text-muted-foreground mb-8">
              Right from <span className="text-accent font-semibold">'what to do'</span>, 
              <span className="text-accent font-semibold"> 'when to do'</span> and 
              <span className="text-accent font-semibold"> 'how to do'</span>
            </p>
          </div>

          {/* Right Card */}
          <div className="bg-card rounded-2xl p-8 shadow-brand border border-border">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Left Side of Card */}
              <div>
                <h4 className="text-2xl font-bold text-accent mb-6">
                  DELIVERY SERVICES
                </h4>
                <ul className="space-y-4">
                  {deliveryServices.map((service, index) => (
                    <li key={index} className="flex items-center text-card-foreground">
                      <ArrowRight className="w-4 h-4 text-accent mr-3 flex-shrink-0" />
                      <span className="font-medium">{service}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right Side of Card */}
              <div>
                <div className="text-center mb-6">
                  <div className="flex items-center justify-center space-x-2 text-sm font-bold text-accent mb-4">
                    <span>ESTABLISH</span>
                    <ArrowRight className="w-4 h-4" />
                    <span>MOBILISE</span>
                    <ArrowRight className="w-4 h-4" />
                    <span>OPTIMISE</span>
                  </div>
                </div>
                
                <div className="space-y-4 text-sm text-card-foreground leading-relaxed">
                  <p>
                    Realise customer experience vision with a results-driven, hybrid Salesforce 
                    delivery model that combines local expertise with global development capacities.
                  </p>
                  <p>
                    Integrate your Salesforce-based systems with customer-facing and back-office 
                    systems to deliver superior customer experience across all channels.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;