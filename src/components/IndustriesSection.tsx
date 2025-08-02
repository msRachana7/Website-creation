
import { Building2, Globe, Zap, Users, ArrowRight, Cloud, Database } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useNavigate } from 'react-router-dom';
import industriesCollaboration from '@/assets/industries-collaboration-abstract.jpg';
import industriesTechnology from '@/assets/industries-technology.jpg';
import industriesTransformation from '@/assets/industries-transformation-abstract.jpg';

const IndustriesSection = () => {
  const navigate = useNavigate();

  const handleIndustryClick = (industryName: string) => {
    // Check if Technology should go to services instead of industries
    if (industryName === 'Technology') {
      navigate('/services');
      setTimeout(() => {
        window.dispatchEvent(new CustomEvent('selectService', { detail: 'Data, DevOps & AI' }));
        const element = document.getElementById('service-selector');
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
      return;
    }

    navigate('/industries');
    // Scroll to the industry selector section after navigation and select the industry
    setTimeout(() => {
      // Map the display names to the exact industry names used in Industries page
      const industryMap: { [key: string]: string } = {
        'Financial Services': 'Financial Services',
        'Healthcare': 'Pharmaceuticals & Life Sciences',
        'Manufacturing': 'Manufacturing',
        'Retail': 'Retail & Commerce',
        'Energy': 'Engineering'
      };
      
      const targetIndustry = industryMap[industryName];
      if (targetIndustry) {
        window.dispatchEvent(new CustomEvent('selectIndustry', { detail: targetIndustry }));
      }
      
      const element = document.getElementById('industry-selector');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  const industries = [
    {
      icon: <Building2 className="w-6 h-6" />,
      name: "Financial Services",
      description: "Digital banking and fintech solutions"
    },
    {
      icon: <Globe className="w-6 h-6" />,
      name: "Healthcare",
      description: "Patient-centered digital health platforms"
    },
    {
      icon: <Zap className="w-6 h-6" />,
      name: "Technology",
      description: "AI-driven enterprise automation"
    },
    {
      icon: <Users className="w-6 h-6" />,
      name: "Manufacturing",
      description: "Smart factory and IoT integration"
    },
    {
      icon: <Building2 className="w-6 h-6" />,
      name: "Retail",
      description: "Omnichannel customer experiences"
    },
    {
      icon: <Globe className="w-6 h-6" />,
      name: "Energy",
      description: "Sustainable energy management systems"
    }
  ];

  const images = [
    {
      src: industriesCollaboration,
      alt: "Team collaboration across industries"
    },
    {
      src: industriesTechnology,
      alt: "Technology integration solutions"
    },
    {
      src: industriesTransformation,
      alt: "Industry transformation initiatives"
    }
  ];

  return (
    <section className="py-28 bg-background">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 font-sarabun">
            Empowering Global Sectors with Scalable Innovation
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto font-sarabun">
            Transforming Industries Through Technology
          </p>
          <p className="text-lg text-muted-foreground max-w-4xl mx-auto leading-relaxed font-sarabun">
            Alphaleo partners with organizations across diverse industries to deliver transformative digital solutions. 
            Our cross-industry expertise enables us to create scalable, innovative platforms that drive operational 
            excellence and sustainable growth in an ever-evolving digital landscape.
          </p>
        </div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start mb-20">
          {/* Left sidebar - Industries list */}
          <div className="bg-gradient-to-br from-deep-indigo to-navy-blue rounded-2xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-white mb-8 font-sarabun">Industries We Serve</h3>
            <div className="space-y-4">
              {industries.map((industry, index) => (
                <div
                  key={index}
                  className="flex items-center space-x-4 p-4 rounded-lg bg-white/10 hover:bg-white/20 transition-all duration-300 cursor-pointer group"
                  onClick={() => handleIndustryClick(industry.name)}
                >
                  <div className="text-white group-hover:text-golden-yellow transition-colors duration-300">
                    {industry.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold text-white group-hover:text-golden-yellow transition-colors duration-300 font-sarabun">
                      {industry.name}
                    </h4>
                    <p className="text-sm text-white/80 group-hover:text-golden-yellow/90 transition-colors duration-300 font-sarabun">
                      {industry.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right content - Images and description */}
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6">
              {images.slice(0, 2).map((image, index) => (
                <Card key={index} className="overflow-hidden group hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-0">
                    <div className="h-32 sm:h-40 lg:h-48 overflow-hidden">
                      <img
                        src={image.src}
                        alt={image.alt}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="flex justify-center">
              <Card className="overflow-hidden group hover:shadow-lg transition-all duration-300">
                <CardContent className="p-0">
                  <div className="h-64 sm:h-80 lg:h-[440px] w-full max-w-[650px] overflow-hidden">
                    <img
                      src={images[2].src}
                      alt={images[2].alt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Bottom sections - full width centered */}
        <div className="py-20">
          <div className="max-w-4xl mx-auto text-center space-y-32">
            {/* Industry Partnerships */}
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-6 font-sarabun">Industry Partnerships</h3>
              <p className="text-muted-foreground mb-8 font-sarabun">
                We collaborate with industry leaders to create solutions that address sector-specific challenges 
                and opportunities in the digital economy.
              </p>
              <div className="relative overflow-hidden">
                <div className="flex gap-12 animate-scroll">
                  <img 
                    src="/lovable-uploads/e578b8ed-b87f-4543-a91c-768cd9d9cd9b.png" 
                    alt="Databricks" 
                    className="h-16 w-auto object-contain flex-shrink-0"
                  />
                  <img 
                    src="/lovable-uploads/0d2e74c1-40bc-40f1-a4bb-c7f204f91eb9.png" 
                    alt="Salesforce" 
                    className="h-16 w-auto object-contain flex-shrink-0"
                  />
                  <img 
                    src="/lovable-uploads/29bbcf19-4fae-4a0f-a338-014019048dce.png" 
                    alt="JFrog" 
                    className="h-16 w-auto object-contain flex-shrink-0"
                  />
                  <img 
                    src="/lovable-uploads/4402bb21-60a4-4fce-a5d4-d2fc9bf2bf30.png" 
                    alt="HCL Volt MX" 
                    className="h-12 w-auto object-contain flex-shrink-0"
                  />
                  {/* Duplicate for seamless loop */}
                  <img 
                    src="/lovable-uploads/e578b8ed-b87f-4543-a91c-768cd9d9cd9b.png" 
                    alt="Databricks" 
                    className="h-16 w-auto object-contain flex-shrink-0"
                  />
                  <img 
                    src="/lovable-uploads/0d2e74c1-40bc-40f1-a4bb-c7f204f91eb9.png" 
                    alt="Salesforce" 
                    className="h-16 w-auto object-contain flex-shrink-0"
                  />
                  <img 
                    src="/lovable-uploads/29bbcf19-4fae-4a0f-a338-014019048dce.png" 
                    alt="JFrog" 
                    className="h-16 w-auto object-contain flex-shrink-0"
                  />
                  <img 
                    src="/lovable-uploads/4402bb21-60a4-4fce-a5d4-d2fc9bf2bf30.png" 
                    alt="HCL Volt MX" 
                    className="h-12 w-auto object-contain flex-shrink-0"
                  />
                </div>
              </div>
            </div>

            {/* Innovation Hub */}
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-6 font-sarabun">Innovation Hub</h3>
              <p className="text-muted-foreground mb-8 font-sarabun">
                Our dedicated research and development center focuses on emerging technologies and 
                cross-industry innovation patterns.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-8 text-muted-foreground font-sarabun">
                <div className="flex items-center gap-3 justify-center sm:justify-start">
                  <Zap className="w-6 h-6 lg:w-8 lg:h-8 text-accent" />
                  <span className="text-sm lg:text-base">AI & Machine Learning Research</span>
                </div>
                <div className="flex items-center gap-3 justify-center sm:justify-start">
                  <Globe className="w-6 h-6 lg:w-8 lg:h-8 text-accent" />
                  <span className="text-sm lg:text-base">Blockchain & Cryptocurrency</span>
                </div>
                <div className="flex items-center gap-3 justify-center sm:justify-start">
                  <Users className="w-6 h-6 lg:w-8 lg:h-8 text-accent" />
                  <span className="text-sm lg:text-base">IoT & Edge Computing</span>
                </div>
                <div className="flex items-center gap-3 justify-center sm:justify-start">
                  <Building2 className="w-6 h-6 lg:w-8 lg:h-8 text-accent" />
                  <span className="text-sm lg:text-base">Quantum Computing Initiatives</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IndustriesSection;
