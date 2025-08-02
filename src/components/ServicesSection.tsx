import { ArrowRight, CheckCircle } from 'lucide-react';
import { cmsContent } from '@/lib/cms';
import { useNavigate } from 'react-router-dom';
import serviceStrategy from '@/assets/service-strategy-abstract.jpg';
import serviceDelivery from '@/assets/service-delivery-abstract.jpg';
import serviceManaged from '@/assets/service-managed-abstract.jpg';
import serviceProduct from '@/assets/service-product-abstract.jpg';

const ServicesSection = () => {
  const navigate = useNavigate();

  const handleServiceClick = (serviceTitle: string) => {
    navigate('/services');
    // Dispatch custom event to select specific service tab and scroll to top of services
    setTimeout(() => {
      // Map service titles to match what's available on services page
      const serviceMap: { [key: string]: string } = {
        [cmsContent.services.cards[0].title]: 'CRM Applications',
        [cmsContent.services.cards[1].title]: 'Data, DevOps & AI', 
        [cmsContent.services.cards[2].title]: 'Enterprise Integration',
        [cmsContent.services.cards[3].title]: 'Digital Experience'
      };
      
      const targetService = serviceMap[serviceTitle] || serviceTitle;
      window.dispatchEvent(new CustomEvent('selectService', { 
        detail: targetService 
      }));
      
      // Scroll to top of services section
      const element = document.getElementById('service-selector');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };
  const serviceCards = [
    {
      title: cmsContent.services.cards[0].title,
      description: cmsContent.services.cards[0].description,
      features: cmsContent.services.cards[0].features,
      image: serviceStrategy
    },
    {
      title: cmsContent.services.cards[1].title,
      description: cmsContent.services.cards[1].description,
      features: cmsContent.services.cards[1].features,
      image: serviceDelivery
    },
    {
      title: cmsContent.services.cards[2].title,
      description: cmsContent.services.cards[2].description,
      features: cmsContent.services.cards[2].features,
      image: serviceManaged
    },
    {
      title: cmsContent.services.cards[3].title,
      description: cmsContent.services.cards[3].description,
      features: cmsContent.services.cards[3].features,
      image: serviceProduct
    }
  ];

  const deliveryServices = cmsContent.services.detailed.deliveryServices;

  return (
    <section className="py-28 bg-muted/30">
      <div className="container mx-auto px-6">
        {/* Service Cards Grid */}
        <div className="mb-20">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center text-foreground mb-16 font-sarabun">
            {cmsContent.services.title}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {serviceCards.map((service, index) => (
              <div 
                key={index}
                className="group bg-card rounded-xl p-6 shadow-lg hover:shadow-brand transition-all duration-300 hover:-translate-y-2 border border-border cursor-pointer"
                onClick={() => handleServiceClick(service.title)}
              >
                <div className="h-48 rounded-lg mb-6 overflow-hidden relative">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-primary opacity-80 group-hover:opacity-70 transition-opacity duration-300" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-white text-lg font-semibold text-center px-4 font-sarabun">
                      {service.title}
                    </span>
                  </div>
                </div>
                <h3 className="text-lg font-bold text-card-foreground mb-3 font-sarabun">
                  {service.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed font-sarabun">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-xs text-muted-foreground font-sarabun">
                      <CheckCircle className="w-3 h-3 text-accent mr-2 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Detailed Services Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-6 leading-tight font-sarabun">
              {cmsContent.services.detailed.title}
            </h3>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 font-sarabun">
              {cmsContent.services.detailed.subtitle}
            </p>
          </div>

          {/* Right Card */}
            <div className="bg-card rounded-2xl p-8 shadow-brand border border-border">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Left Side of Card */}
              <div>
                <h4 className="text-xl font-bold text-accent mb-6 font-sarabun">
                  {cmsContent.services.detailed.deliveryTitle}
                </h4>
                <ul className="space-y-3">
                  {deliveryServices.map((service, index) => (
                    <li key={index} className="flex items-center text-card-foreground font-sarabun">
                      <ArrowRight className="w-4 h-4 text-accent mr-3 flex-shrink-0" />
                      <span className="font-medium text-sm">{service}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right Side of Card */}
              <div>
                <div className="text-center mb-6">
                  <div className="flex items-center justify-center space-x-2 text-xs font-bold text-accent mb-4 font-sarabun">
                    {cmsContent.services.detailed.process.map((step, index) => (
                      <div key={index} className="flex items-center">
                        <span>{step}</span>
                        {index < cmsContent.services.detailed.process.length - 1 && (
                          <ArrowRight className="w-3 h-3 mx-2" />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="space-y-3 text-xs text-card-foreground leading-relaxed font-sarabun">
                  <p>
                    {cmsContent.services.detailed.description1}
                  </p>
                  <p>
                    {cmsContent.services.detailed.description2}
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
