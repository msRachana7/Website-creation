import { useState } from 'react';
import { 
  FlaskConical, 
  Database,
  ArrowRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import Navigation from '@/components/Navigation';

const Labs = () => {
  const [selectedLab, setSelectedLab] = useState('CRM labs');

  const labs = [
    {
      name: 'CRM labs',
      icon: FlaskConical,
      title: 'CRM Labs',
      description: 'Innovation laboratory focused on next-generation CRM technologies, exploring artificial intelligence, machine learning, and advanced automation to revolutionize customer relationship management experiences.'
    },
    {
      name: 'Data labs',
      icon: Database,
      title: 'Data Labs',
      description: 'Cutting-edge research and development in data science, analytics, and business intelligence. Experimenting with emerging technologies to unlock new insights and drive data-driven innovation.'
    }
  ];

  const selectedLabData = labs.find(lab => lab.name === selectedLab);

  return (
    <div className="min-h-screen bg-gradient-to-br from-deep-indigo via-navy-blue to-deep-indigo">
      <Navigation />
      
      {/* Main Content */}
      <div className="pt-16 pb-8">
        {/* Top Tagline */}
        <div className="text-center mb-6 px-6">
          <h1 className="text-2xl md:text-3xl font-bold text-white mb-2 font-sarabun">
            Labs & Incubation
          </h1>
          <p className="text-base text-white/80 max-w-2xl mx-auto font-sarabun">
            Innovation laboratories driving the future of enterprise technology through research, experimentation, and breakthrough solutions.
          </p>
        </div>

        {/* Two-Column Layout */}
        <div className="container mx-auto px-6 mb-12">
          <div className="flex flex-col lg:flex-row bg-white/5 backdrop-blur-sm rounded-lg overflow-hidden shadow-brand max-w-4xl mx-auto">
            
            {/* Left Sidebar */}
            <div className="lg:w-1/3 bg-gradient-to-b from-emerald-900 to-emerald-800 p-4">
              <h2 className="text-lg font-bold text-white mb-4 font-sarabun">Innovation Labs</h2>
              
              <nav className="space-y-1">
                {labs.map((lab) => {
                  const IconComponent = lab.icon;
                  const isActive = selectedLab === lab.name;
                  
                  return (
                    <button
                      key={lab.name}
                      onClick={() => setSelectedLab(lab.name)}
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
                      <span className="font-medium">{lab.name}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Right Panel */}
            <div className="lg:w-2/3 p-4 lg:p-6 bg-gradient-to-br from-slate-900/90 to-slate-800/90">
              {selectedLabData && (
                <div className="space-y-4">
                  {/* Lab Title */}
                  <div className="space-y-2">
                    <h2 className="text-xl lg:text-2xl font-bold text-white font-sarabun">
                      {selectedLabData.title}
                    </h2>
                    
                    {/* Lab Description */}
                    <p className="text-sm text-slate-300 leading-relaxed font-sarabun">
                      {selectedLabData.description}
                    </p>
                  </div>

                  {/* Learn More Button */}
                  <div className="pt-2">
                    <Button 
                      variant="outline" 
                      size="sm"
                      className="group bg-transparent border-2 border-emerald-400 text-emerald-400 hover:bg-emerald-400 hover:text-emerald-900 transition-all duration-300 font-sarabun font-semibold px-4 py-1"
                    >
                      EXPLORE LAB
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
          
          {/* Research Focus Areas Section */}
          <section className="bg-gradient-to-r from-emerald-900/20 to-emerald-800/20 py-10">
            <div className="container mx-auto px-6">
              <h2 className="text-xl font-bold text-white mb-4 font-sarabun text-center">
                Research Focus Areas
              </h2>
              <p className="text-slate-300 text-center max-w-2xl mx-auto font-sarabun text-sm">
                Our research initiatives span emerging technologies including artificial intelligence, quantum computing, blockchain, and next-generation user interfaces to shape the future of enterprise solutions.
              </p>
            </div>
          </section>

          {/* Innovation Pipeline Section */}
          <section className="bg-gradient-to-r from-slate-900/40 to-slate-800/40 py-10">
            <div className="container mx-auto px-6">
              <h2 className="text-xl font-bold text-white mb-4 font-sarabun text-center">
                Innovation Pipeline
              </h2>
              <p className="text-slate-300 text-center max-w-2xl mx-auto font-sarabun text-sm">
                A structured approach to innovation from concept to commercialization, ensuring breakthrough technologies transition effectively from research to market-ready solutions.
              </p>
            </div>
          </section>

          {/* Collaboration Partners Section */}
          <section className="bg-gradient-to-r from-emerald-800/20 to-emerald-700/20 py-10">
            <div className="container mx-auto px-6">
              <h2 className="text-xl font-bold text-white mb-4 font-sarabun text-center">
                Collaboration Partners
              </h2>
              <p className="text-slate-300 text-center max-w-2xl mx-auto font-sarabun text-sm">
                Strategic partnerships with leading universities, research institutions, and technology companies accelerate innovation and ensure access to cutting-edge research and development capabilities.
              </p>
            </div>
          </section>

          {/* Innovation Showcase Section */}
          <section className="bg-gradient-to-r from-slate-800/40 to-slate-900/40 py-10">
            <div className="container mx-auto px-6">
              <h2 className="text-xl font-bold text-white mb-4 font-sarabun text-center">
                Innovation Showcase
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
                <div className="bg-white/5 backdrop-blur-sm rounded-lg p-4 border border-emerald-400/20">
                  <p className="text-slate-300 italic mb-3 font-sarabun text-sm">
                    "The AI-powered CRM prototype increased our sales prediction accuracy by 60%."
                  </p>
                  <div className="text-emerald-400 font-semibold font-sarabun text-sm">— Beta Testing Partner</div>
                </div>
                <div className="bg-white/5 backdrop-blur-sm rounded-lg p-4 border border-emerald-400/20">
                  <p className="text-slate-300 italic mb-3 font-sarabun text-sm">
                    "The data visualization innovation transformed how we understand customer behavior."
                  </p>
                  <div className="text-emerald-400 font-semibold font-sarabun text-sm">— Research Collaborator</div>
                </div>
                <div className="bg-white/5 backdrop-blur-sm rounded-lg p-4 border border-emerald-400/20">
                  <p className="text-slate-300 italic mb-3 font-sarabun text-sm">
                    "Early access to lab innovations gave us a competitive advantage in the market."
                  </p>
                  <div className="text-emerald-400 font-semibold font-sarabun text-sm">— Innovation Partner</div>
                </div>
              </div>
            </div>
          </section>

          {/* Research Publications Section */}
          <section className="bg-gradient-to-r from-emerald-700/20 to-emerald-900/20 py-10">
            <div className="container mx-auto px-6">
              <h2 className="text-xl font-bold text-white mb-4 font-sarabun text-center">
                Research Publications
              </h2>
              <p className="text-slate-300 text-center max-w-2xl mx-auto mb-6 font-sarabun text-sm">
                Access our latest research findings, technical papers, and innovation insights that contribute to the broader technology community and industry knowledge base.
              </p>
              <div className="flex justify-center">
                <Button 
                  variant="outline" 
                  className="bg-transparent border-2 border-emerald-400 text-emerald-400 hover:bg-emerald-400 hover:text-emerald-900 transition-all duration-300 font-sarabun font-semibold text-sm"
                >
                  View Publications
                </Button>
              </div>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
};

export default Labs;