import { Building2, Globe, Zap, Users, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useNavigate } from 'react-router-dom';
import industriesCollaboration from '@/assets/industries-collaboration-abstract.jpg';
import industriesTechnology from '@/assets/industries-technology.jpg';
import industriesTransformation from '@/assets/industries-transformation-abstract.jpg';

const IndustriesSection = () => {
  const navigate = useNavigate();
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
        <div className="grid lg:grid-cols-2 gap-12 items-start mb-20">
          {/* Left sidebar - Industries list */}
          <div className="bg-gradient-to-br from-deep-indigo to-navy-blue rounded-2xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-white mb-8 font-sarabun">Industries We Serve</h3>
            <div className="space-y-4">
              {industries.map((industry, index) => (
                <div
                  key={index}
                  className="flex items-center space-x-4 p-4 rounded-lg bg-white/10 hover:bg-white/20 transition-all duration-300 cursor-pointer group"
                >
                  <div className="text-white group-hover:text-mid-purple transition-colors duration-300">
                    {industry.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold text-white group-hover:text-mid-purple transition-colors duration-300 font-sarabun">
                      {industry.name}
                    </h4>
                    <p className="text-sm text-white/80 group-hover:text-mid-purple/80 transition-colors duration-300 font-sarabun">
                      {industry.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right content - Images aligned with Industries We Serve box */}
          <div className="space-y-4">
            {/* Two small images on top, side by side */}
            <div className="grid grid-cols-2 gap-4">
              {images.slice(0, 2).map((image, index) => (
                <Card key={index} className="overflow-hidden group hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-0">
                    <div className="h-32 overflow-hidden">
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
            
            {/* One long image below */}
            <Card className="overflow-hidden group hover:shadow-lg transition-all duration-300">
              <CardContent className="p-0">
                <div className="h-32 overflow-hidden">
                  <img
                    src={images[2].src}
                    alt={images[2].alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </CardContent>
            </Card>
            
            {/* Another long image at the bottom */}
            <Card className="overflow-hidden group hover:shadow-lg transition-all duration-300">
              <CardContent className="p-0">
                <div className="h-32 overflow-hidden">
                  <img
                    src={images[0].src}
                    alt={images[0].alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="py-8"></div>

        {/* Bottom sections - restructured */}
        <div className="grid lg:grid-cols-2 gap-16 mt-20">
          {/* Left side - stacked sections */}
          <div className="space-y-12">
            {/* Industry Partnerships */}
            <div className="text-left">
              <h3 className="text-2xl font-bold text-foreground mb-6 font-sarabun">Industry Partnerships</h3>
              <p className="text-muted-foreground mb-6 font-sarabun">
                We collaborate with industry leaders to create solutions that address sector-specific challenges 
                and opportunities in the digital economy.
              </p>
              <Button 
                variant="outline" 
                className="border-mid-purple text-mid-purple hover:bg-mid-purple hover:text-white font-sarabun"
                onClick={() => navigate('/industries')}
              >
                View Partners
              </Button>
            </div>

            {/* Innovation Hub under Industry Partnerships */}
            <div className="text-left mt-16">
              <h3 className="text-2xl font-bold text-foreground mb-6 font-sarabun">Innovation Hub</h3>
              <p className="text-muted-foreground mb-6 font-sarabun">
                Our dedicated research and development center focuses on emerging technologies and 
                cross-industry innovation patterns.
              </p>
              <Button 
                variant="outline" 
                className="border-mid-purple text-mid-purple hover:bg-mid-purple hover:text-white font-sarabun"
                onClick={() => navigate('/labs')}
              >
                Explore Innovation
              </Button>
            </div>
          </div>

          {/* Right side - empty for balance */}
          <div></div>
        </div>
      </div>
    </section>
  );
};

export default IndustriesSection;