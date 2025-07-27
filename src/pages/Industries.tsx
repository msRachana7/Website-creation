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
    <div className="min-h-screen bg-gradient-to-br from-deep-indigo via-navy-blue to-deep-indigo">
      <Navigation />
      
      {/* Main Content */}
      <div className="pt-16 pb-8">
        {/* Top Tagline */}
        <div className="text-center mb-6 px-6">
          <h1 className="text-2xl md:text-3xl font-bold text-white mb-2 font-sarabun">
            Industries
          </h1>
          <p className="text-base text-white/80 max-w-2xl mx-auto font-sarabun">
            Trusted partners that drive real adoption and value for financial institutions.
          </p>
        </div>

        {/* Two-Column Layout */}
        <div className="container mx-auto px-6 mb-12">
          <div className="flex flex-col lg:flex-row bg-white/5 backdrop-blur-sm rounded-lg overflow-hidden shadow-brand max-w-4xl mx-auto">
            
            {/* Left Sidebar */}
            <div className="lg:w-1/3 bg-gradient-to-b from-emerald-900 to-emerald-800 p-4">
              <h2 className="text-lg font-bold text-white mb-4 font-sarabun">Industry Expertise</h2>
              
              <nav className="space-y-1">
                {industries.map((industry) => {
                  const IconComponent = industry.icon;
                  const isActive = selectedIndustry === industry.name;
                  
                  return (
                    <button
                      key={industry.name}
                      onClick={() => setSelectedIndustry(industry.name)}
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
                      <span className="font-medium">{industry.name}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Right Panel */}
            <div className="lg:w-2/3 p-4 lg:p-6 bg-gradient-to-br from-slate-900/90 to-slate-800/90">
              {selectedIndustryData && (
                  <div className="space-y-4">
                  {/* Industry Title */}
                  <div className="space-y-2">
                    <h2 className="text-xl lg:text-2xl font-bold text-white font-sarabun">
                      {selectedIndustryData.title}
                    </h2>
                    
                    {/* Industry Description */}
                    <p className="text-sm text-slate-300 leading-relaxed font-sarabun">
                      {selectedIndustryData.description}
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
          
          {/* Industry List Section */}
          <section className="bg-gradient-to-r from-emerald-900/20 to-emerald-800/20 py-10">
            <div className="container mx-auto px-6">
              <h2 className="text-xl font-bold text-white mb-4 font-sarabun text-center">
                Industry List
              </h2>
              <p className="text-slate-300 text-center max-w-2xl mx-auto font-sarabun text-sm">
                We serve diverse industries with specialized solutions tailored to meet unique sector challenges and regulatory requirements. Our comprehensive expertise spans across traditional and emerging markets.
              </p>
            </div>
          </section>

          {/* Technology Partners Section */}
          <section className="bg-gradient-to-r from-slate-900/40 to-slate-800/40 py-10">
            <div className="container mx-auto px-6">
              <h2 className="text-xl font-bold text-white mb-4 font-sarabun text-center">
                Technology Partners
              </h2>
              <p className="text-slate-300 text-center max-w-2xl mx-auto font-sarabun text-sm">
                Strategic alliances with leading technology providers enable us to deliver cutting-edge solutions and maintain our position at the forefront of digital innovation.
              </p>
            </div>
          </section>

          {/* Industry Partners Section */}
          <section className="bg-gradient-to-r from-emerald-800/20 to-emerald-700/20 py-10">
            <div className="container mx-auto px-6">
              <h2 className="text-xl font-bold text-white mb-4 font-sarabun text-center">
                Industry Partners
              </h2>
              <p className="text-slate-300 text-center max-w-2xl mx-auto font-sarabun text-sm">
                Collaborative partnerships with industry leaders and domain experts help us deliver specialized knowledge and proven methodologies to accelerate client success.
              </p>
            </div>
          </section>

          {/* Customer Snippets Section */}
          <section className="bg-gradient-to-r from-slate-800/40 to-slate-900/40 py-10">
            <div className="container mx-auto px-6">
              <h2 className="text-xl font-bold text-white mb-4 font-sarabun text-center">
                Customer Snippets
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
                <div className="bg-white/5 backdrop-blur-sm rounded-lg p-4 border border-emerald-400/20">
                  <p className="text-slate-300 italic mb-3 font-sarabun text-sm">
                    "The digital transformation project exceeded our expectations and delivered measurable ROI within the first quarter."
                  </p>
                  <div className="text-emerald-400 font-semibold font-sarabun text-sm">— Financial Services Client</div>
                </div>
                <div className="bg-white/5 backdrop-blur-sm rounded-lg p-4 border border-emerald-400/20">
                  <p className="text-slate-300 italic mb-3 font-sarabun text-sm">
                    "Their expertise in regulatory compliance saved us months of development time and potential compliance issues."
                  </p>
                  <div className="text-emerald-400 font-semibold font-sarabun text-sm">— Healthcare Organization</div>
                </div>
                <div className="bg-white/5 backdrop-blur-sm rounded-lg p-4 border border-emerald-400/20">
                  <p className="text-slate-300 italic mb-3 font-sarabun text-sm">
                    "The managed services approach allowed us to focus on core business while ensuring optimal system performance."
                  </p>
                  <div className="text-emerald-400 font-semibold font-sarabun text-sm">— Manufacturing Company</div>
                </div>
              </div>
            </div>
          </section>

          {/* Thought Leadership Section */}
          <section className="bg-gradient-to-r from-emerald-700/20 to-emerald-900/20 py-10">
            <div className="container mx-auto px-6">
              <h2 className="text-xl font-bold text-white mb-4 font-sarabun text-center">
                Thought Leadership / Blogs
              </h2>
              <p className="text-slate-300 text-center max-w-2xl mx-auto mb-6 font-sarabun text-sm">
                Stay informed with our latest insights, industry trends, and expert perspectives on digital transformation and technology innovation.
              </p>
              <div className="flex justify-center">
                <Button 
                  variant="outline" 
                  className="bg-transparent border-2 border-emerald-400 text-emerald-400 hover:bg-emerald-400 hover:text-emerald-900 transition-all duration-300 font-sarabun font-semibold text-sm"
                >
                  View All Articles
                </Button>
              </div>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
};

export default Industries;