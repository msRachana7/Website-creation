import { useState } from 'react';
import { 
  Phone, 
  Building, 
  CreditCard, 
  Cog, 
  ShoppingCart,
  Heart,
  Wrench,
  Briefcase,
  ArrowRight,
  Cloud,
  Shield,
  Database,
  Users
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import Navigation from "@/components/Navigation";
import industryDiversityImg from "@/assets/industries-collaboration.jpg";
import serverInfrastructureImg from "@/assets/industry-server-infrastructure.jpg";
import innovationNetworkImg from "@/assets/industry-innovation-network.jpg";
import analyticsDashboardImg from "@/assets/industry-analytics-dashboard.jpg";

const Industries = () => {
  const [selectedIndustry, setSelectedIndustry] = useState('Financial Services');

  const industries = [
    { name: 'Telecommunications', icon: Phone },
    { name: 'Public Sector', icon: Building },
    { name: 'Financial Services', icon: CreditCard },
    { name: 'Manufacturing', icon: Cog },
    { name: 'Retail & Commerce', icon: ShoppingCart },
    { name: 'Pharmaceuticals & Life Sciences', icon: Heart },
    { name: 'Engineering', icon: Wrench },
    { name: 'Services', icon: Briefcase }
  ];

  const selectedIndustryData = industries.find(industry => industry.name === selectedIndustry);

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      {/* Top Spacing */}
      <div className="pt-24 pb-16">
        
        {/* Page Title */}
        <div className="container mx-auto px-6 mb-12">
          <h1 className="text-3xl lg:text-4xl font-bold text-navy-blue font-sarabun">
            Industry Expertise
          </h1>
        </div>

        {/* Main Section: Two-Column Layout */}
        <div className="container mx-auto px-6 mb-16">
          <div className="flex flex-col lg:flex-row bg-white rounded-lg overflow-hidden shadow-lg max-w-6xl mx-auto">
            
            {/* Left Sidebar */}
            <div className="lg:w-80 bg-deep-indigo p-6">
              <h3 className="text-lg font-bold text-white mb-6 font-sarabun">Industry Expertise</h3>
              
              <nav className="space-y-2">
                {industries.map((industry) => {
                  const IconComponent = industry.icon;
                  const isActive = selectedIndustry === industry.name;
                  
                  return (
                    <button
                      key={industry.name}
                      onClick={() => setSelectedIndustry(industry.name)}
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
                      <span className="font-medium">{industry.name}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Right Panel */}
            <div className="flex-1 p-8 bg-white">
              {selectedIndustryData && (
                <div className="space-y-6">
                  {/* Industry Title */}
                  <h2 className="text-2xl lg:text-3xl font-bold text-mid-purple font-sarabun">
                    {selectedIndustryData.name}
                  </h2>
                  
                  {/* Industry Description */}
                  <p className="text-base text-brand-black leading-relaxed font-sarabun">
                    Comprehensive solutions tailored for {selectedIndustryData.name.toLowerCase()}, delivering innovative technology implementations that drive operational efficiency, enhance customer experience, and accelerate digital transformation initiatives.
                  </p>

                  {/* Learn More Button */}
                  <div className="pt-4">
                    <Button 
                      variant="outline" 
                      className="group bg-white border-2 border-bright-purple text-bright-purple hover:bg-bright-purple/10 transition-all duration-300 font-sarabun font-medium px-6 py-2"
                    >
                      LEARN MORE
                      <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Full-Width Sections with Alternating Layout */}
        <div className="space-y-0">
          
          {/* Industry List Section - White Background, Left Text / Right Image */}
          <section className="py-16 bg-white">
            <div className="container mx-auto px-6">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                {/* Text Content */}
                <div className="space-y-6">
                  <h2 className="text-2xl lg:text-3xl font-bold text-mid-purple font-sarabun">
                    Industry List
                  </h2>
                  <p className="text-lg text-brand-black leading-relaxed font-sarabun">
                    We serve diverse industries with specialized solutions tailored to meet unique sector challenges and regulatory requirements. Our expertise spans financial services, healthcare, manufacturing, retail, and emerging technology sectors.
                  </p>
                  <div className="space-y-3 text-brand-black font-sarabun">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-mid-purple rounded-full"></div>
                      <span>Financial Services & Banking</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-mid-purple rounded-full"></div>
                      <span>Healthcare & Life Sciences</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-mid-purple rounded-full"></div>
                      <span>Manufacturing & Engineering</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-mid-purple rounded-full"></div>
                      <span>Retail & E-commerce</span>
                    </div>
                  </div>
                </div>
                
                {/* Image */}
                <div className="relative">
                  <div className="relative overflow-hidden rounded-lg shadow-lg">
                    <img 
                      src={industryDiversityImg} 
                      alt="Industry diversity collaboration" 
                      className="w-full h-64 lg:h-80 object-cover transition-transform duration-300 hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-golden-yellow/20 to-transparent"></div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Technology Partners Section - Greyish Purple Background, Right Text / Left Image */}
          <section className="py-16 bg-greyish-purple">
            <div className="container mx-auto px-6">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                {/* Image */}
                <div className="relative">
                  <div className="relative overflow-hidden rounded-lg shadow-lg">
                    <img 
                      src={serverInfrastructureImg} 
                      alt="Server infrastructure and technology" 
                      className="w-full h-64 lg:h-80 object-cover transition-transform duration-300 hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-bright-purple/15 to-transparent"></div>
                  </div>
                </div>
                
                {/* Text Content */}
                <div className="space-y-6">
                  <h2 className="text-2xl lg:text-3xl font-bold text-bright-purple font-sarabun">
                    Technology Partners
                  </h2>
                  <p className="text-lg text-brand-black leading-relaxed font-sarabun">
                    Strategic alliances with leading technology providers enable us to deliver cutting-edge solutions and maintain our position at the forefront of digital innovation. Our partnerships ensure access to the latest tools and platforms.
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

          {/* Industry Partners Section - White Background, Left Text / Right Image */}
          <section className="py-16 bg-white">
            <div className="container mx-auto px-6">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                {/* Text Content */}
                <div className="space-y-6">
                  <h2 className="text-2xl lg:text-3xl font-bold text-mid-purple font-sarabun">
                    Industry Partners
                  </h2>
                  <p className="text-lg text-brand-black leading-relaxed font-sarabun">
                    Collaborative partnerships with industry leaders and domain experts help us deliver specialized knowledge and proven methodologies to accelerate client success. Together, we drive innovation and transformation.
                  </p>
                  <div className="space-y-3 text-brand-black font-sarabun">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-mid-purple rounded-full"></div>
                      <span>Industry Associations</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-mid-purple rounded-full"></div>
                      <span>Domain Experts</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-mid-purple rounded-full"></div>
                      <span>Research Institutions</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-mid-purple rounded-full"></div>
                      <span>Innovation Networks</span>
                    </div>
                  </div>
                </div>
                
                {/* Image */}
                <div className="relative">
                  <div className="relative overflow-hidden rounded-lg shadow-lg">
                    <img 
                      src={innovationNetworkImg} 
                      alt="Innovation network and technology collaboration" 
                      className="w-full h-64 lg:h-80 object-cover transition-transform duration-300 hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-golden-yellow/10 to-transparent"></div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Customer Snippets Section - Greyish Purple Background */}
          <section className="py-16 bg-greyish-purple">
            <div className="container mx-auto px-6">
              <h2 className="text-2xl lg:text-3xl font-bold text-bright-purple mb-8 font-sarabun">
                Customer Snippets
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl">
                <div className="bg-white rounded-lg p-6 border border-mid-purple/20 shadow-sm">
                  <p className="text-brand-black italic mb-4 font-sarabun">
                    "Their financial services transformation reduced our processing time by 60% and significantly improved customer satisfaction."
                  </p>
                  <div className="text-bright-purple font-semibold font-sarabun text-sm">— Banking Executive</div>
                </div>
                <div className="bg-white rounded-lg p-6 border border-mid-purple/20 shadow-sm">
                  <p className="text-brand-black italic mb-4 font-sarabun">
                    "The manufacturing automation solution optimized our production line and increased efficiency by 40%."
                  </p>
                  <div className="text-bright-purple font-semibold font-sarabun text-sm">— Manufacturing Director</div>
                </div>
                <div className="bg-white rounded-lg p-6 border border-mid-purple/20 shadow-sm">
                  <p className="text-brand-black italic mb-4 font-sarabun">
                    "Their healthcare technology implementation streamlined our patient management system and improved care delivery."
                  </p>
                  <div className="text-bright-purple font-semibold font-sarabun text-sm">— Healthcare Administrator</div>
                </div>
              </div>
            </div>
          </section>

          {/* Thought Leadership / Blogs Section - White Background */}
          <section className="py-16 bg-white">
            <div className="container mx-auto px-6">
              <h2 className="text-2xl lg:text-3xl font-bold text-mid-purple mb-8 font-sarabun">
                Thought Leadership / Blogs
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl">
                <article className="space-y-4">
                  <div className="relative overflow-hidden rounded-lg">
                    <img 
                      src={analyticsDashboardImg} 
                      alt="Analytics dashboard insights" 
                      className="w-full h-48 object-cover transition-transform duration-300 hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-mid-purple/10 to-transparent"></div>
                  </div>
                  <h3 className="text-xl font-bold text-navy-blue font-sarabun">
                    Digital Transformation in Financial Services
                  </h3>
                  <p className="text-brand-black font-sarabun">
                    Exploring the latest trends and innovations reshaping the financial industry through digital transformation initiatives.
                  </p>
                  <Button 
                    variant="outline" 
                    className="group text-bright-purple border-bright-purple hover:bg-bright-purple/10 font-sarabun text-sm"
                  >
                    READ MORE
                    <ArrowRight className="ml-2 w-3 h-3 group-hover:translate-x-1 transition-transform duration-300" />
                  </Button>
                </article>
                
                <article className="space-y-4">
                  <div className="relative overflow-hidden rounded-lg">
                    <img 
                      src={serverInfrastructureImg} 
                      alt="Technology infrastructure" 
                      className="w-full h-48 object-cover transition-transform duration-300 hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-mid-purple/10 to-transparent"></div>
                  </div>
                  <h3 className="text-xl font-bold text-navy-blue font-sarabun">
                    The Future of Cloud Infrastructure
                  </h3>
                  <p className="text-brand-black font-sarabun">
                    How modern cloud solutions are enabling scalable, secure, and efficient business operations across industries.
                  </p>
                  <Button 
                    variant="outline" 
                    className="group text-bright-purple border-bright-purple hover:bg-bright-purple/10 font-sarabun text-sm"
                  >
                    READ MORE
                    <ArrowRight className="ml-2 w-3 h-3 group-hover:translate-x-1 transition-transform duration-300" />
                  </Button>
                </article>
                
                <article className="space-y-4">
                  <div className="relative overflow-hidden rounded-lg">
                    <img 
                      src={innovationNetworkImg} 
                      alt="Innovation and collaboration" 
                      className="w-full h-48 object-cover transition-transform duration-300 hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-mid-purple/10 to-transparent"></div>
                  </div>
                  <h3 className="text-xl font-bold text-navy-blue font-sarabun">
                    Innovation Through Strategic Partnerships
                  </h3>
                  <p className="text-brand-black font-sarabun">
                    Building collaborative ecosystems that drive innovation and create sustainable competitive advantages.
                  </p>
                  <Button 
                    variant="outline" 
                    className="group text-bright-purple border-bright-purple hover:bg-bright-purple/10 font-sarabun text-sm"
                  >
                    READ MORE
                    <ArrowRight className="ml-2 w-3 h-3 group-hover:translate-x-1 transition-transform duration-300" />
                  </Button>
                </article>
              </div>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
};

export default Industries;