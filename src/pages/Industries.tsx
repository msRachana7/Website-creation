import { useState } from 'react';
import { 
  Phone, 
  Building2, 
  Banknote, 
  Factory, 
  ShoppingCart, 
  Pill, 
  Wrench, 
  Users,
  ArrowRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import Navigation from '@/components/Navigation';

const Industries = () => {
  const [selectedIndustry, setSelectedIndustry] = useState('Financial Services');

  const industries = [
    {
      name: 'Telecommunications',
      icon: Phone,
      title: 'Telecommunications',
      description: 'Driving digital transformation and customer experience excellence in the telecom sector with cutting-edge CRM solutions, data analytics, and managed services.'
    },
    {
      name: 'Public Sector',
      icon: Building2,
      title: 'Public Sector',
      description: 'Empowering government organizations with modern technology solutions that improve citizen services, enhance operational efficiency, and drive digital innovation.'
    },
    {
      name: 'Financial Services',
      icon: Banknote,
      title: 'Financial Services',
      description: 'Accelerating digital transformation for banks, credit unions, and financial institutions with comprehensive CRM platforms, data-driven insights, and regulatory compliance solutions.'
    },
    {
      name: 'Manufacturing',
      icon: Factory,
      title: 'Manufacturing',
      description: 'Optimizing production processes and supply chain management through advanced automation, IoT integration, and intelligent data analytics platforms.'
    },
    {
      name: 'Retail & Commerce',
      icon: ShoppingCart,
      title: 'Retail & Commerce',
      description: 'Revolutionizing customer experiences and operational efficiency through omnichannel commerce platforms, personalization engines, and inventory management solutions.'
    },
    {
      name: 'Pharmaceuticals & Life Sciences',
      icon: Pill,
      title: 'Pharmaceuticals & Life Sciences',
      description: 'Supporting innovation in healthcare with compliant technology solutions for research, clinical trials, regulatory reporting, and patient engagement.'
    },
    {
      name: 'Engineering',
      icon: Wrench,
      title: 'Engineering',
      description: 'Enabling engineering excellence through project management platforms, CAD integration, quality assurance tools, and collaborative design environments.'
    },
    {
      name: 'Services',
      icon: Users,
      title: 'Services',
      description: 'Transforming service delivery with customer relationship management, workforce optimization, billing automation, and performance analytics solutions.'
    }
  ];

  const selectedIndustryData = industries.find(industry => industry.name === selectedIndustry);

  return (
    <div className="min-h-screen bg-gradient-to-br from-deep-indigo via-navy-blue to-mid-purple">
      <Navigation />
      
      {/* Main Content */}
      <div className="pt-20 pb-12">
        {/* Top Tagline */}
        <div className="text-center mb-12 px-6">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 font-sarabun">
            Industries
          </h1>
          <p className="text-xl text-white/80 max-w-4xl mx-auto font-sarabun">
            Trusted partners that drive real adoption and value for financial institutions.
          </p>
        </div>

        {/* Two-Column Layout */}
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row bg-white/5 backdrop-blur-sm rounded-2xl overflow-hidden shadow-brand">
            
            {/* Left Sidebar */}
            <div className="lg:w-1/3 bg-gradient-to-b from-emerald-900 to-emerald-800 p-8">
              <h2 className="text-2xl font-bold text-white mb-8 font-sarabun">Industry Expertise</h2>
              
              <nav className="space-y-2">
                {industries.map((industry) => {
                  const IconComponent = industry.icon;
                  const isActive = selectedIndustry === industry.name;
                  
                  return (
                    <button
                      key={industry.name}
                      onClick={() => setSelectedIndustry(industry.name)}
                      className={`w-full flex items-center gap-4 p-4 rounded-lg transition-all duration-300 text-left font-sarabun ${
                        isActive 
                          ? 'bg-emerald-700/50 text-white shadow-lg' 
                          : 'text-emerald-100 hover:bg-emerald-800/30 hover:text-white'
                      }`}
                    >
                      <IconComponent 
                        className={`w-5 h-5 flex-shrink-0 ${
                          isActive ? 'text-emerald-200' : 'text-emerald-300'
                        }`} 
                      />
                      <span className="font-medium">{industry.name}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Right Panel */}
            <div className="lg:w-2/3 p-8 lg:p-12 bg-gradient-to-br from-slate-900/90 to-slate-800/90">
              {selectedIndustryData && (
                <div className="space-y-8">
                  {/* Industry Title */}
                  <div className="space-y-4">
                    <h2 className="text-4xl lg:text-5xl font-bold text-white font-sarabun">
                      {selectedIndustryData.title}
                    </h2>
                    
                    {/* Industry Description */}
                    <p className="text-lg text-slate-300 leading-relaxed font-sarabun max-w-3xl">
                      {selectedIndustryData.description}
                    </p>
                  </div>

                  {/* Learn More Button */}
                  <div className="pt-6">
                    <Button 
                      variant="outline" 
                      size="lg"
                      className="group bg-transparent border-2 border-emerald-400 text-emerald-400 hover:bg-emerald-400 hover:text-emerald-900 transition-all duration-300 font-sarabun font-semibold px-8 py-3"
                    >
                      LEARN MORE
                      <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                    </Button>
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Industries;