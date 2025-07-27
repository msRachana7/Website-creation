import { ArrowRight, CheckCircle } from 'lucide-react';
import iconStrategy from '@/assets/icon-strategy.jpg';
import iconDelivery from '@/assets/icon-delivery.jpg';
import iconManaged from '@/assets/icon-managed.jpg';
import iconProduct from '@/assets/icon-product.jpg';

const ServicesSection = () => {
  const serviceCards = [
    {
      title: "Strategy & Advisory",
      description: "Blueprint your strategic programs with our end-to-end experience",
      features: ["Market Analysis", "Technology Selection", "Roadmap Planning"],
      icon: iconStrategy
    },
    {
      title: "Delivery Services", 
      description: "Results-driven hybrid delivery model combining local and global expertise",
      features: ["Implementation", "Integration", "Change Management"],
      icon: iconDelivery
    },
    {
      title: "Managed Services",
      description: "Ongoing optimization and support for your CRM and digital investments", 
      features: ["24/7 Support", "Performance Monitoring", "Continuous Improvement"],
      icon: iconManaged
    },
    {
      title: "Product Development",
      description: "Custom solutions tailored to your unique business requirements",
      features: ["Custom Applications", "API Development", "Data Solutions"],
      icon: iconProduct
    }
  ];

  const deliveryServices = [
    "IMPLEMENTATION",
    "INTEGRATION", 
    "DATA STRATEGY",
    "CHANGE MANAGEMENT"
  ];

  return (
    <section className="py-24 bg-muted/20">
      <div className="container mx-auto px-6">
        {/* Service Cards Grid */}
        <div className="mb-24">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-center text-foreground mb-4 font-sarabun">
            Explore What We Do
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground text-center mb-20 max-w-3xl mx-auto font-sarabun font-light">
            Comprehensive solutions designed to transform your business through strategic advisory, implementation, and ongoing support
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {serviceCards.map((service, index) => (
              <div 
                key={index}
                className="group bg-card rounded-2xl p-8 shadow-soft hover:shadow-brand transition-all duration-500 hover:-translate-y-3 border border-border/50 hover:border-accent/20"
              >
                <div className="relative h-48 rounded-xl mb-8 overflow-hidden bg-gradient-accent/10">
                  <img
                    src={service.icon}
                    alt={`${service.title} icon`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-accent/20 group-hover:bg-gradient-accent/30 transition-all duration-500" />
                </div>
                <h3 className="text-xl font-bold text-card-foreground mb-4 font-sarabun group-hover:text-accent transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed font-sarabun font-light">
                  {service.description}
                </p>
                <ul className="space-y-3">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-muted-foreground font-sarabun">
                      <CheckCircle className="w-4 h-4 text-accent mr-3 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Detailed Services Section */}
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Left Content */}
          <div>
            <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-8 leading-tight font-sarabun">
              Leverage our <span className="text-accent">END to END</span> experience gained across the years 
              delivering many complex programs across the clouds to blueprint your strategic programs
            </h3>
            <p className="text-xl text-muted-foreground mb-8 font-sarabun font-light leading-relaxed">
              Right from <span className="text-accent font-semibold">'what to do'</span>, 
              <span className="text-accent font-semibold"> 'when to do'</span> and 
              <span className="text-accent font-semibold"> 'how to do'</span>
            </p>
          </div>

          {/* Right Card */}
          <div className="bg-card rounded-3xl p-10 shadow-brand border border-border/50 hover:shadow-accent transition-all duration-500">
            <div className="grid md:grid-cols-2 gap-10">
              {/* Left Side of Card */}
              <div>
                <h4 className="text-2xl font-bold text-accent mb-8 font-sarabun">
                  DELIVERY SERVICES
                </h4>
                <ul className="space-y-5">
                  {deliveryServices.map((service, index) => (
                    <li key={index} className="flex items-center text-card-foreground">
                      <ArrowRight className="w-5 h-5 text-accent mr-4 flex-shrink-0" />
                      <span className="font-medium font-sarabun">{service}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right Side of Card */}
              <div>
                <div className="text-center mb-8">
                  <div className="flex items-center justify-center space-x-3 text-sm font-bold text-accent mb-6 font-sarabun">
                    <span>ESTABLISH</span>
                    <ArrowRight className="w-4 h-4" />
                    <span>MOBILISE</span>
                    <ArrowRight className="w-4 h-4" />
                    <span>OPTIMISE</span>
                  </div>
                </div>
                
                <div className="space-y-5 text-sm text-card-foreground leading-relaxed font-sarabun font-light">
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