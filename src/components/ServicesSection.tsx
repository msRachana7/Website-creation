import { ArrowRight, CheckCircle } from 'lucide-react';
import { homeCMS } from '@/cms/home';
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
        [homeCMS.servicesOverview.cards[0].title]: 'CRM Applications',
        [homeCMS.servicesOverview.cards[1].title]: 'Data, DevOps & AI', 
        [homeCMS.servicesOverview.cards[2].title]: 'Enterprise Integration',
        [homeCMS.servicesOverview.cards[3].title]: 'Digital Experience'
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

  return (
    <section className="py-28 bg-muted/30">
      <div className="container mx-auto px-6">
        {/* Service Cards Grid */}
        <div className="mb-20">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center text-foreground mb-16 font-sarabun">
            {homeCMS.servicesOverview.title}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {homeCMS.servicesOverview.cards.map((service, index) => (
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
      </div>
    </section>
  );
};

export default ServicesSection;