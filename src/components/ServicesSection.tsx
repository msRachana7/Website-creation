import { ArrowRight, CheckCircle } from 'lucide-react';
import { websiteContent } from '@/data/cms';
import serviceStrategy from '@/assets/service-strategy.jpg';
import serviceDelivery from '@/assets/service-delivery.jpg';
import serviceManaged from '@/assets/service-managed.jpg';
import serviceProduct from '@/assets/service-product.jpg';

const ServicesSection = () => {
  const serviceImages = [serviceStrategy, serviceDelivery, serviceManaged, serviceProduct];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        {/* Service Cards Grid */}
        <div className="mb-20">
          <h2 className="text-center text-foreground mb-16">
            {websiteContent.services.title}
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {websiteContent.services.cards.map((service, index) => (
              <div 
                key={index}
                className="group bg-card rounded-xl p-6 shadow-lg hover:shadow-brand transition-all duration-300 hover:-translate-y-2 border border-border"
              >
                <div className="h-32 rounded-lg mb-6 overflow-hidden">
                  <img 
                    src={serviceImages[index]} 
                    alt={service.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-card-foreground mb-4">
                  {service.title}
                </h3>
                <p className="text-body text-muted-foreground mb-6">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-caption text-muted-foreground">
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
            <h3 className="text-foreground mb-8">
              {websiteContent.services.detailed.title.split('END to END').map((part, index) => (
                <span key={index}>
                  {part}
                  {index === 0 && <span className="text-accent">END to END</span>}
                </span>
              ))}
            </h3>
            <p className="text-lead text-muted-foreground mb-8">
              {websiteContent.services.detailed.subtitle.split("'").map((part, index) => (
                <span key={index}>
                  {index % 2 === 1 ? (
                    <span className="text-accent font-semibold">'{part}'</span>
                  ) : (
                    part
                  )}
                </span>
              ))}
            </p>
          </div>

          {/* Right Card */}
          <div className="bg-card rounded-2xl p-8 shadow-brand border border-border">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Left Side of Card */}
              <div>
                <h4 className="text-accent mb-6">
                  {websiteContent.services.detailed.deliveryServices.title}
                </h4>
                <ul className="space-y-4">
                  {websiteContent.services.detailed.deliveryServices.items.map((service, index) => (
                    <li key={index} className="flex items-center text-card-foreground">
                      <ArrowRight className="w-4 h-4 text-accent mr-3 flex-shrink-0" />
                      <span className="font-medium text-body">{service}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right Side of Card */}
              <div>
                <div className="text-center mb-6">
                  <div className="flex items-center justify-center space-x-2 text-caption font-bold text-accent mb-4">
                    {websiteContent.services.detailed.deliveryServices.process.map((step, index) => (
                      <span key={index} className="flex items-center">
                        <span>{step}</span>
                        {index < websiteContent.services.detailed.deliveryServices.process.length - 1 && (
                          <ArrowRight className="w-4 h-4 mx-2" />
                        )}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="space-y-4 text-caption text-card-foreground leading-relaxed">
                  {websiteContent.services.detailed.deliveryServices.description.map((desc, index) => (
                    <p key={index}>{desc}</p>
                  ))}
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