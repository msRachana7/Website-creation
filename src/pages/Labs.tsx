import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Navigation from '@/components/Navigation';
import { cmsContent } from '@/lib/cms';

// Import generated images
import crmDashboardImage from '@/assets/crm-abstract-dashboard.jpg';
import dataPipelinesImage from '@/assets/data-pipelines-abstract.jpg';

const Labs = () => {


  return (
    <div className="min-h-screen bg-muted/30">
      <Navigation />
      
      {/* Top Two-Column Layout (No Image) */}
      <div className="pt-24 pb-16">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left Column */}
              <div className="space-y-6">
                <h1 className="text-3xl lg:text-4xl font-bold text-navy-blue font-sarabun">
                  {cmsContent.labs.hero.title}
                </h1>
                
                <p className="text-lg text-gray-700 leading-relaxed font-sarabun">
                  {cmsContent.labs.hero.description}
                </p>
                
                <Button 
                  variant="outline" 
                  className="border-2 border-bright-purple text-bright-purple hover:bg-bright-purple hover:text-white transition-all duration-300 font-sarabun font-semibold w-fit"
                >
                  Learn More
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
              
              {/* Right Column - Empty/Whitespace */}
              <div className="hidden lg:block">
                <div className="h-64"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CRM Labs Section */}
      <section className="py-20 bg-muted/50" id="crm-labs">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            {/* Title - Left Aligned */}
            <h2 className="text-3xl font-bold text-navy-blue font-sarabun mb-12">
              {cmsContent.labs.crmLabs.title}
            </h2>
            
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left Column - Project List */}
              <div className="space-y-8">
                {cmsContent.labs.crmLabs.projects.map((project, index) => (
                  <div key={index} className="space-y-3">
                    <h3 className="text-xl font-bold text-mid-purple font-sarabun">
                      {project.name}
                    </h3>
                    <h4 className="text-lg font-semibold text-navy-blue font-sarabun">
                      {project.title}
                    </h4>
                    <p className="text-gray-700 leading-relaxed font-sarabun">
                      {project.description}
                    </p>
                  </div>
                ))}
              </div>
              
              {/* Right Column - Abstract Image */}
              <div className="flex justify-center">
                <img 
                  src={crmDashboardImage} 
                  alt="Abstract CRM dashboard visualization"
                  className="w-full h-80 object-cover rounded-lg shadow-xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Data Labs Section */}
      <section className="py-20 bg-greyish-purple" id="data-labs">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            {/* Title - Right Aligned */}
            <h2 className="text-3xl font-bold text-navy-blue font-sarabun mb-12 text-right">
              {cmsContent.labs.dataLabs.title}
            </h2>
            
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left Column - Abstract Image */}
              <div className="flex justify-center">
                <img 
                  src={dataPipelinesImage} 
                  alt="Abstract data pipelines visualization"
                  className="w-full h-80 object-cover rounded-lg shadow-xl"
                />
              </div>
              
              {/* Right Column - Project List */}
              <div className="space-y-8">
                {cmsContent.labs.dataLabs.projects.map((project, index) => (
                  <div key={index} className="space-y-3">
                    <h3 className="text-xl font-bold text-mid-purple font-sarabun">
                      {project.name}
                    </h3>
                    <h4 className="text-lg font-semibold text-navy-blue font-sarabun">
                      {project.title}
                    </h4>
                    <p className="text-gray-700 leading-relaxed font-sarabun">
                      {project.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Labs;