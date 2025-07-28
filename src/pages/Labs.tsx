import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Navigation from '@/components/Navigation';

// Import all generated images
import testbeltImage from '@/assets/labs-testbelt.jpg';
import visionbenchImage from '@/assets/labs-visionbench.jpg';
import supplychainImage from '@/assets/labs-supplychain.jpg';
import pharmasalesImage from '@/assets/labs-pharmasales.jpg';
import agenticAiImage from '@/assets/labs-agentic-ai.jpg';

const Labs = () => {
  const [selectedInitiative, setSelectedInitiative] = useState('TestBelt');

  const initiatives = [
    {
      name: 'TestBelt',
      title: 'TestBelt Innovation Platform',
      description: 'Advanced testing framework revolutionizing automated quality assurance through intelligent test generation, real-time monitoring, and predictive failure detection across enterprise applications.',
      image: testbeltImage
    },
    {
      name: 'VisionBenchAI',
      title: 'VisionBench AI Laboratory',
      description: 'Cutting-edge computer vision benchmarking platform that evaluates and optimizes AI models through comprehensive performance metrics and standardized testing protocols.',
      image: visionbenchImage
    },
    {
      name: 'SupplyChainAI',
      title: 'SupplyChain AI Solutions',
      description: 'Intelligent supply chain optimization platform leveraging machine learning to predict demand, optimize logistics, and enhance end-to-end supply chain visibility.',
      image: supplychainImage
    },
    {
      name: 'PharmaSalesMX',
      title: 'PharmaSales MX Platform',
      description: 'Revolutionary pharmaceutical sales intelligence system providing data-driven insights, compliance management, and automated reporting for healthcare professionals.',
      image: pharmasalesImage
    }
  ];

  const selectedData = initiatives.find(init => init.name === selectedInitiative);

  const fullWidthSections = [
    {
      category: 'CRM Labs',
      initiative: 'PharmaSalesMX',
      title: 'Pharmaceutical Sales Intelligence',
      description: 'Transforming pharmaceutical sales through AI-powered analytics, real-time market insights, and automated compliance reporting that drives revenue growth and regulatory adherence.',
      image: pharmasalesImage,
      layout: 'left-text',
      background: 'white'
    },
    {
      category: 'CRM Labs',
      initiative: 'Agentic AI Solutions',
      title: 'Next-Generation CRM Automation',
      description: 'Revolutionary AI agents that understand customer context, automate complex workflows, and provide intelligent recommendations to enhance customer relationships and drive business growth.',
      image: agenticAiImage,
      layout: 'right-text',
      background: 'greyish-purple'
    },
    {
      category: 'CRM Labs',
      initiative: 'VisionBenchAI',
      title: 'Visual Analytics Platform',
      description: 'Advanced computer vision technology that analyzes customer behavior, processes visual data, and provides actionable insights for enhanced customer engagement strategies.',
      image: visionbenchImage,
      layout: 'left-text',
      background: 'white'
    },
    {
      category: 'CRM Labs',
      initiative: 'SupplyChainAI',
      title: 'Customer Supply Integration',
      description: 'Intelligent supply chain platform that connects customer demand with real-time inventory management, ensuring optimal product availability and customer satisfaction.',
      image: supplychainImage,
      layout: 'right-text',
      background: 'greyish-purple'
    },
    {
      category: 'Data Labs',
      initiative: 'TestBelt',
      title: 'Data Quality Assurance',
      description: 'Comprehensive testing framework that ensures data integrity, validates analytical models, and maintains high-quality data pipelines for reliable business intelligence.',
      image: testbeltImage,
      layout: 'left-text',
      background: 'white'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Top Two-Column Layout */}
      <div className="pt-16">
        <div className="flex flex-col lg:flex-row min-h-[600px]">
          
          {/* Left Sidebar - Deep Indigo */}
          <div className="lg:w-1/3 bg-deep-indigo p-8">
            <h1 className="text-2xl font-bold text-white mb-8 font-sarabun">
              Labs & Incubation
            </h1>
            
            <nav className="space-y-2">
              {initiatives.map((initiative) => (
                <button
                  key={initiative.name}
                  onClick={() => setSelectedInitiative(initiative.name)}
                  className={`w-full text-left p-4 rounded-lg transition-all duration-300 font-sarabun ${
                    selectedInitiative === initiative.name
                      ? 'bg-white/20 text-white shadow-lg' 
                      : 'text-white/80 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {initiative.name}
                </button>
              ))}
            </nav>
          </div>

          {/* Right Panel - Dynamic Display */}
          <div className="lg:w-2/3 bg-white flex flex-col lg:flex-row">
            <div className="flex-1 p-8 flex flex-col justify-center">
              {selectedData && (
                <div className="space-y-6">
                  <h2 className="text-3xl font-bold text-navy-blue font-sarabun">
                    {selectedData.title}
                  </h2>
                  
                  <p className="text-gray-700 leading-relaxed font-sarabun">
                    {selectedData.description}
                  </p>
                  
                  <Button 
                    variant="outline" 
                    className="border-2 border-bright-purple text-bright-purple hover:bg-bright-purple hover:text-white transition-all duration-300 font-sarabun font-semibold w-fit"
                  >
                    Learn More
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              )}
            </div>
            
            <div className="lg:w-2/5 p-8 flex items-center justify-center">
              {selectedData && (
                <img 
                  src={selectedData.image} 
                  alt={selectedData.title}
                  className="w-full h-64 object-cover rounded-lg shadow-lg"
                />
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Below-the-Fold Sections */}
      <div className="space-y-0">
        {fullWidthSections.map((section, index) => (
          <section 
            key={index}
            className={`py-20 ${section.background === 'white' ? 'bg-white' : 'bg-greyish-purple-bg'}`}
          >
            <div className="container mx-auto px-8">
              {section.layout === 'left-text' ? (
                <div className="flex flex-col lg:flex-row items-center gap-12">
                  <div className="lg:w-1/2 space-y-6">
                    <div className="text-sm font-semibold text-mid-purple mb-2 font-sarabun">
                      {section.category}
                    </div>
                    <h2 className="text-4xl font-bold text-navy-blue font-sarabun">
                      {section.initiative}
                    </h2>
                    <h3 className="text-2xl font-semibold text-mid-purple font-sarabun">
                      {section.title}
                    </h3>
                    <p className="text-gray-700 leading-relaxed text-lg font-sarabun">
                      {section.description}
                    </p>
                  </div>
                  <div className="lg:w-1/2">
                    <img 
                      src={section.image} 
                      alt={section.initiative}
                      className="w-full h-80 object-cover rounded-lg shadow-xl"
                    />
                  </div>
                </div>
              ) : (
                <div className="flex flex-col lg:flex-row-reverse items-center gap-12">
                  <div className="lg:w-1/2 space-y-6">
                    <div className="text-sm font-semibold text-mid-purple mb-2 font-sarabun">
                      {section.category}
                    </div>
                    <h2 className="text-4xl font-bold text-navy-blue font-sarabun">
                      {section.initiative}
                    </h2>
                    <h3 className="text-2xl font-semibold text-mid-purple font-sarabun">
                      {section.title}
                    </h3>
                    <p className="text-gray-700 leading-relaxed text-lg font-sarabun">
                      {section.description}
                    </p>
                  </div>
                  <div className="lg:w-1/2">
                    <img 
                      src={section.image} 
                      alt={section.initiative}
                      className="w-full h-80 object-cover rounded-lg shadow-xl"
                    />
                  </div>
                </div>
              )}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};

export default Labs;