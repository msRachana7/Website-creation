import { useState } from 'react';
import { 
  Users, 
  Database, 
  Network, 
  Palette, 
  Megaphone,
  ArrowRight,
  Building,
  Shield,
  Cloud
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import Navigation from '@/components/Navigation';
import cloudDashboardImg from "@/assets/service-cloud-dashboard.jpg";
import integrationImg from "@/assets/service-integration.jpg";
import crmAnalyticsImg from "@/assets/service-crm-analytics.jpg";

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
      description: 'Intelligent data platforms and AI-powered solutions that transform raw data into actionable insights, optimize development workflows, and enable intelligent decision-making.'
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
      description: 'User-centric digital solutions that create engaging, intuitive experiences across all touchpoints, driving customer satisfaction and business growth through innovative design.'
    },
    {
      name: 'Marketing',
      icon: Megaphone,
      title: 'Marketing',
      description: 'Data-driven marketing automation and analytics platforms that enable personalized customer journeys, optimize campaign performance, and maximize marketing ROI.'
    }
  ];

  const selectedServiceData = services.find(service => service.name === selectedService);

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      {/* Top Spacing */}
      <div className="pt-24 pb-16">
        
        {/* Page Title */}
        <div className="container mx-auto px-6 mb-12">
          <h1 className="text-3xl lg:text-4xl font-bold text-navy-blue font-sarabun">
            Service Expertise
          </h1>
        </div>

        {/* Header Tagline */}
        <div className="text-center mb-12">
          <div className="container mx-auto px-6">
            <h2 className="text-2xl lg:text-3xl font-sarabun text-navy-blue max-w-4xl mx-auto">
              Trusted partners that drive real adoption and value for financial institutions.
            </h2>
          </div>
        </div>

        {/* Two-Column Layout */}
        <div className="container mx-auto px-6 mb-16">
          <div className="flex flex-col lg:flex-row bg-white rounded-lg overflow-hidden shadow-lg max-w-6xl mx-auto">
            
            {/* Left Sidebar */}
            <div className="lg:w-80 bg-deep-indigo p-6">
              <h3 className="text-lg font-bold text-white mb-6 font-sarabun">Service Offerings</h3>
              
              <nav className="space-y-2">
                {services.map((service) => {
                  const IconComponent = service.icon;
                  const isActive = selectedService === service.name;
                  
                  return (
                    <button
                      key={service.name}
                      onClick={() => setSelectedService(service.name)}
                      className={`w-full flex items-center gap-3 p-3 rounded-md transition-all duration-300 text-left font-sarabun text-sm ${
                        isActive 
                          ? 'bg-mid-purple text-white shadow-md' 
                          : 'text-white/80 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      <IconComponent 
                        className={`w-4 h-4 flex-shrink-0 ${
                          isActive ? 'text-golden-yellow' : 'text-white/70'
                        }`} 
                      />
                      <span className="font-medium">{service.name}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Right Content Panel */}
            <div className="flex-1 flex">
              {/* Content */}
              <div className="flex-1 p-8 bg-white">
                {selectedServiceData && (
                  <div className="space-y-6">
                    {/* Service Title */}
                    <h2 className="text-2xl lg:text-3xl font-bold text-bright-purple font-sarabun">
                      {selectedServiceData.title}
                    </h2>
                    
                    {/* Service Description */}
                    <p className="text-base text-brand-black leading-relaxed font-sarabun">
                      {selectedServiceData.description}
                    </p>

                    {/* Learn More Button */}
                    <div className="pt-4">
                      <Button 
                        variant="outline" 
                        className="group bg-white border-2 border-mid-purple text-mid-purple hover:bg-bright-purple/10 transition-all duration-300 font-sarabun font-medium px-6 py-2"
                      >
                        LEARN MORE
                        <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                      </Button>
                    </div>
                  </div>
                )}
              </div>
              
              {/* Right Image */}
              <div className="hidden lg:block lg:w-64 xl:w-80">
                <div className="h-full relative overflow-hidden">
                  <img 
                    src={crmAnalyticsImg} 
                    alt="Service analytics dashboard" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-bright-purple/10 to-transparent"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Sections with Alternating Layout */}
        <div className="space-y-0">
          
          {/* Practices & Services Section - White Background, Left Text / Right Image */}
          <section className="py-16 bg-white">
            <div className="container mx-auto px-6">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                {/* Text Content */}
                <div className="space-y-6">
                  <h2 className="text-2xl lg:text-3xl font-bold text-mid-purple font-sarabun">
                    Practices & Services
                  </h2>
                  <p className="text-lg text-brand-black leading-relaxed font-sarabun">
                    Our comprehensive service portfolio combines strategic consulting, cutting-edge technology implementation, and ongoing support to ensure sustainable digital transformation success across all practice areas.
                  </p>
                  <div className="space-y-3 text-brand-black font-sarabun">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-mid-purple rounded-full"></div>
                      <span>Strategic Consulting & Advisory</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-mid-purple rounded-full"></div>
                      <span>Technology Implementation</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-mid-purple rounded-full"></div>
                      <span>Digital Transformation</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-mid-purple rounded-full"></div>
                      <span>Ongoing Support & Optimization</span>
                    </div>
                  </div>
                </div>
                
                {/* Image */}
                <div className="relative">
                  <div className="relative overflow-hidden rounded-lg shadow-lg">
                    <img 
                      src={cloudDashboardImg} 
                      alt="Cloud dashboard and services" 
                      className="w-full h-64 lg:h-80 object-cover transition-transform duration-300 hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-mid-purple/10 to-transparent"></div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Partners Section - Greyish Purple Background, Right Text / Left Image */}
          <section className="py-16 bg-greyish-purple">
            <div className="container mx-auto px-6">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                {/* Image */}
                <div className="relative">
                  <div className="relative overflow-hidden rounded-lg shadow-lg">
                    <img 
                      src={integrationImg} 
                      alt="Enterprise integration systems" 
                      className="w-full h-64 lg:h-80 object-cover transition-transform duration-300 hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-bright-purple/15 to-transparent"></div>
                  </div>
                </div>
                
                {/* Text Content */}
                <div className="space-y-6">
                  <h2 className="text-2xl lg:text-3xl font-bold text-bright-purple font-sarabun">
                    Partners
                  </h2>
                  <p className="text-lg text-brand-black leading-relaxed font-sarabun">
                    Strategic alliances with industry-leading technology providers and consulting firms enable us to deliver best-in-class solutions and maintain our position at the forefront of digital innovation.
                  </p>
                  <div className="space-y-3 text-brand-black font-sarabun">
                    <div className="flex items-center gap-3">
                      <Cloud className="w-4 h-4 text-bright-purple" />
                      <span>Cloud Platform Providers</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Building className="w-4 h-4 text-bright-purple" />
                      <span>Enterprise Software Vendors</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Database className="w-4 h-4 text-bright-purple" />
                      <span>AI & Analytics Platforms</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Shield className="w-4 h-4 text-bright-purple" />
                      <span>Security & Compliance Tools</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Customer Snippets Section - White Background */}
          <section className="py-16 bg-white">
            <div className="container mx-auto px-6">
              <h2 className="text-2xl lg:text-3xl font-bold text-mid-purple mb-8 font-sarabun">
                Customer Snippets
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl">
                <div className="bg-white rounded-lg p-6 border border-mid-purple/20 shadow-sm">
                  <p className="text-brand-black italic mb-4 font-sarabun">
                    "The CRM implementation streamlined our sales process and increased conversion rates by 35% within the first quarter."
                  </p>
                  <div className="text-bright-purple font-semibold font-sarabun text-sm">— Enterprise Client</div>
                </div>
                <div className="bg-white rounded-lg p-6 border border-mid-purple/20 shadow-sm">
                  <p className="text-brand-black italic mb-4 font-sarabun">
                    "Their AI and data analytics solutions transformed our decision-making capabilities and operational efficiency."
                  </p>
                  <div className="text-bright-purple font-semibold font-sarabun text-sm">— Technology Company</div>
                </div>
                <div className="bg-white rounded-lg p-6 border border-mid-purple/20 shadow-sm">
                  <p className="text-brand-black italic mb-4 font-sarabun">
                    "The digital experience platform exceeded user engagement expectations and drove significant business growth."
                  </p>
                  <div className="text-bright-purple font-semibold font-sarabun text-sm">— Retail Organization</div>
                </div>
              </div>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
};

export default Services;