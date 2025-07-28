import Navigation from "@/components/Navigation";
import industryDiversityImg from "@/assets/industries-collaboration.jpg";
import techCollaborationImg from "@/assets/industries-technology.jpg";
import teamworkImg from "@/assets/team-collaboration-diverse.jpg";

const Industries = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      {/* Top Spacing */}
      <div className="pt-24 pb-16">
        
        {/* Section 1: Industry List - Text Left, Image Right */}
        <section className="py-16">
          <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Text Content */}
              <div className="space-y-6">
                <h2 className="text-3xl lg:text-4xl font-bold text-mid-purple font-sarabun">
                  Industry List
                </h2>
                <p className="text-lg text-navy-blue leading-relaxed font-sarabun">
                  We serve diverse industries with specialized solutions tailored to meet unique sector challenges and regulatory requirements. Our expertise spans financial services, healthcare, manufacturing, retail, and emerging technology sectors.
                </p>
                <div className="space-y-3 text-navy-blue font-sarabun">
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

        {/* Section 2: Technology Partners - Image Left, Text Right */}
        <section className="py-16 bg-gradient-to-r from-slate-50/50 to-slate-100/30">
          <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Image */}
              <div className="relative">
                <div className="relative overflow-hidden rounded-lg shadow-lg">
                  <img 
                    src={techCollaborationImg} 
                    alt="Technology collaboration" 
                    className="w-full h-64 lg:h-80 object-cover transition-transform duration-300 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-bright-purple/15 to-transparent"></div>
                </div>
              </div>
              
              {/* Text Content */}
              <div className="space-y-6">
                <h2 className="text-3xl lg:text-4xl font-bold text-deep-indigo font-sarabun">
                  Technology Partners
                </h2>
                <p className="text-lg text-black leading-relaxed font-sarabun">
                  Strategic alliances with leading technology providers enable us to deliver cutting-edge solutions and maintain our position at the forefront of digital innovation. Our partnerships ensure access to the latest tools and platforms.
                </p>
                <div className="space-y-3 text-black font-sarabun">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-bright-purple rounded-full"></div>
                    <span>Cloud Platform Providers</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-bright-purple rounded-full"></div>
                    <span>Enterprise Software Vendors</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-bright-purple rounded-full"></div>
                    <span>AI & Analytics Platforms</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-bright-purple rounded-full"></div>
                    <span>Security & Compliance Tools</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Industry Partners - Text Left, Image Right */}
        <section className="py-16">
          <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Text Content */}
              <div className="space-y-6">
                <h2 className="text-3xl lg:text-4xl font-bold font-sarabun" style={{ color: 'hsl(42 100% 50% / 0.8)' }}>
                  Industry Partners
                </h2>
                <p className="text-lg text-deep-indigo leading-relaxed font-sarabun">
                  Collaborative partnerships with industry leaders and domain experts help us deliver specialized knowledge and proven methodologies to accelerate client success. Together, we drive innovation and transformation.
                </p>
                <div className="space-y-3 text-deep-indigo font-sarabun">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: 'hsl(42 100% 50% / 0.8)' }}></div>
                    <span>Industry Associations</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: 'hsl(42 100% 50% / 0.8)' }}></div>
                    <span>Domain Experts & Consultants</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: 'hsl(42 100% 50% / 0.8)' }}></div>
                    <span>Research Institutions</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: 'hsl(42 100% 50% / 0.8)' }}></div>
                    <span>Innovation Networks</span>
                  </div>
                </div>
              </div>
              
              {/* Image */}
              <div className="relative">
                <div className="relative overflow-hidden rounded-lg shadow-lg">
                  <img 
                    src={teamworkImg} 
                    alt="Professional teamwork collaboration" 
                    className="w-full h-64 lg:h-80 object-cover transition-transform duration-300 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-golden-yellow/10 to-transparent"></div>
                </div>
              </div>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
};

export default Industries;