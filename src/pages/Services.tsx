import { useState } from 'react';
import { 
  Users, 
  Database, 
  Bot, 
  Network, 
  Palette, 
  Megaphone,
  ArrowRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import Navigation from '@/components/Navigation';

const Services = () => {
  const [selectedService, setSelectedService] = useState('CRM Applications');

  const services = [
    {
      name: 'CRM Applications',
      icon: Users,
      title: 'CRM Applications',
      description: 'Comprehensive customer relationship management solutions that streamline sales processes, enhance customer engagement, and drive revenue growth through advanced automation and analytics.'
    },
    {
      name: 'Data, DevOps & AI',
      icon: Database,
      title: 'Data, DevOps & AI',
      description: 'Intelligent data platforms and AI-powered solutions that transform raw data into actionable insights, optimize development workflows, and enable intelligent decision-making across your organization.'
    },
    {
      name: 'Enterprise Integration',
      icon: Network,
      title: 'Enterprise Integration',
      description: 'Seamless system integration services that connect disparate business applications, streamline data flow, and create unified digital ecosystems for enhanced operational efficiency.'
    },
    {
      name: 'Digital Experience',
      icon: Palette,
      title: 'Digital Experience',
      description: 'User-centric digital solutions that create engaging, intuitive experiences across all touchpoints, driving customer satisfaction and business growth through innovative design and technology.'
    },
    {
      name: 'Marketing',
      icon: Megaphone,
      title: 'Marketing',
      description: 'Data-driven marketing automation and analytics platforms that enable personalized customer journeys, optimize campaign performance, and maximize marketing ROI through intelligent insights.'
    }
  ];

  const selectedServiceData = services.find(service => service.name === selectedService);

  return (
    <div className="min-h-screen bg-gradient-to-br from-deep-indigo via-navy-blue to-deep-indigo">
      <Navigation />
      
      {/* Main Content */}
      <div className="pt-16 pb-8">
        {/* Top Tagline */}
        <div className="text-center mb-6 px-6">
          <h1 className="text-2xl md:text-3xl font-bold text-white mb-2 font-sarabun">
            Services
          </h1>
          <p className="text-base text-white/80 max-w-2xl mx-auto font-sarabun">
            Comprehensive technology solutions designed to accelerate your digital transformation journey.
          </p>
        </div>

        {/* Two-Column Layout */}
        <div className="container mx-auto px-6 mb-12">
          <div className="flex flex-col lg:flex-row bg-white/5 backdrop-blur-sm rounded-lg overflow-hidden shadow-brand max-w-4xl mx-auto">
            
            {/* Left Sidebar */}
            <div className="lg:w-1/3 bg-gradient-to-b from-emerald-900 to-emerald-800 p-4">
              <h2 className="text-lg font-bold text-white mb-4 font-sarabun">Service Offerings</h2>
              
              <nav className="space-y-1">
                {services.map((service) => {
                  const IconComponent = service.icon;
                  const isActive = selectedService === service.name;
                  
                  return (
                    <button
                      key={service.name}
                      onClick={() => setSelectedService(service.name)}
                      className={`w-full flex items-center gap-2 p-2 rounded-md transition-all duration-300 text-left font-sarabun text-sm ${
                        isActive 
                          ? 'bg-emerald-700/50 text-white shadow-md' 
                          : 'text-emerald-100 hover:bg-emerald-800/30 hover:text-white'
                      }`}
                    >
                      <IconComponent 
                        className={`w-4 h-4 flex-shrink-0 ${
                          isActive ? 'text-emerald-200' : 'text-emerald-300'
                        }`} 
                      />
                      <span className="font-medium">{service.name}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Right Panel */}
            <div className="lg:w-2/3 p-4 lg:p-6 bg-gradient-to-br from-slate-900/90 to-slate-800/90">
              {selectedServiceData && (
                <div className="space-y-4">
                  {/* Service Title */}
                  <div className="space-y-2">
                    <h2 className="text-xl lg:text-2xl font-bold text-white font-sarabun">
                      {selectedServiceData.title}
                    </h2>
                    
                    {/* Service Description */}
                    <p className="text-sm text-slate-300 leading-relaxed font-sarabun">
                      {selectedServiceData.description}
                    </p>
                  </div>

                  {/* Learn More Button */}
                  <div className="pt-2">
                    <Button 
                      variant="outline" 
                      size="sm"
                      className="group bg-transparent border-2 border-emerald-400 text-emerald-400 hover:bg-emerald-400 hover:text-emerald-900 transition-all duration-300 font-sarabun font-semibold px-4 py-1"
                    >
                      LEARN MORE
                      <ArrowRight className="ml-2 w-3 h-3 group-hover:translate-x-1 transition-transform duration-300" />
                    </Button>
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>

        {/* Additional Sections */}
        <div className="space-y-12">
          
          {/* Service Capabilities Section */}
          <section className="bg-gradient-to-r from-emerald-900/20 to-emerald-800/20 py-10">
            <div className="container mx-auto px-6">
              <h2 className="text-xl font-bold text-white mb-4 font-sarabun text-center">
                Service Capabilities
              </h2>
              <p className="text-slate-300 text-center max-w-2xl mx-auto font-sarabun text-sm">
                Our comprehensive service portfolio combines strategic consulting, cutting-edge technology implementation, and ongoing support to ensure sustainable digital transformation success.
              </p>
            </div>
          </section>

          {/* Technology Stack Section */}
          <section className="bg-gradient-to-r from-slate-900/40 to-slate-800/40 py-10">
            <div className="container mx-auto px-6">
              <h2 className="text-xl font-bold text-white mb-4 font-sarabun text-center">
                Technology Stack
              </h2>
              <p className="text-slate-300 text-center max-w-2xl mx-auto font-sarabun text-sm">
                Leveraging best-in-class technologies and platforms to deliver robust, scalable solutions that meet enterprise requirements and drive business innovation.
              </p>
            </div>
          </section>

          {/* Implementation Methodology Section */}
          <section className="bg-gradient-to-r from-emerald-800/20 to-emerald-700/20 py-10">
            <div className="container mx-auto px-6">
              <h2 className="text-xl font-bold text-white mb-4 font-sarabun text-center">
                Implementation Methodology
              </h2>
              <p className="text-slate-300 text-center max-w-2xl mx-auto font-sarabun text-sm">
                Proven agile methodologies and best practices ensure rapid deployment, minimal disruption, and maximum value realization throughout the implementation lifecycle.
              </p>
            </div>
          </section>

          {/* Client Success Stories Section */}
          <section className="bg-gradient-to-r from-slate-800/40 to-slate-900/40 py-10">
            <div className="container mx-auto px-6">
              <h2 className="text-xl font-bold text-white mb-4 font-sarabun text-center">
                Client Success Stories
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
                <div className="bg-white/5 backdrop-blur-sm rounded-lg p-4 border border-emerald-400/20">
                  <p className="text-slate-300 italic mb-3 font-sarabun text-sm">
                    "The CRM implementation streamlined our sales process and increased conversion rates by 35%."
                  </p>
                  <div className="text-emerald-400 font-semibold font-sarabun text-sm">— Enterprise Client</div>
                </div>
                <div className="bg-white/5 backdrop-blur-sm rounded-lg p-4 border border-emerald-400/20">
                  <p className="text-slate-300 italic mb-3 font-sarabun text-sm">
                    "Their AI and data analytics solutions transformed our decision-making capabilities."
                  </p>
                  <div className="text-emerald-400 font-semibold font-sarabun text-sm">— Technology Company</div>
                </div>
                <div className="bg-white/5 backdrop-blur-sm rounded-lg p-4 border border-emerald-400/20">
                  <p className="text-slate-300 italic mb-3 font-sarabun text-sm">
                    "The digital experience platform exceeded user engagement expectations significantly."
                  </p>
                  <div className="text-emerald-400 font-semibold font-sarabun text-sm">— Retail Organization</div>
                </div>
              </div>
            </div>
          </section>

          {/* Resources & Documentation Section */}
          <section className="bg-gradient-to-r from-emerald-700/20 to-emerald-900/20 py-10">
            <div className="container mx-auto px-6">
              <h2 className="text-xl font-bold text-white mb-4 font-sarabun text-center">
                Resources & Documentation
              </h2>
              <p className="text-slate-300 text-center max-w-2xl mx-auto mb-6 font-sarabun text-sm">
                Access comprehensive documentation, best practices, and technical resources to maximize the value of our service offerings.
              </p>
              <div className="flex justify-center">
                <Button 
                  variant="outline" 
                  className="bg-transparent border-2 border-emerald-400 text-emerald-400 hover:bg-emerald-400 hover:text-emerald-900 transition-all duration-300 font-sarabun font-semibold text-sm"
                >
                  View Resources
                </Button>
              </div>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
};

export default Services;