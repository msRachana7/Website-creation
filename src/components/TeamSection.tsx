import teamCollaboration from '@/assets/team-collaboration.jpg';
import { websiteContent } from '@/data/cms';

const TeamSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Image */}
          <div className="lg:w-1/2">
            <div className="relative">
              <img
                src={teamCollaboration}
                alt="Team Collaboration"
                className="w-full rounded-2xl shadow-brand"
              />
              <div className="absolute inset-0 bg-gradient-primary opacity-10 rounded-2xl" />
            </div>
          </div>

          {/* Content */}
          <div className="lg:w-1/2">
            <h2 className="text-foreground mb-8">
              {websiteContent.team.title} 
              <span className="text-accent"> {websiteContent.team.highlight}</span>
            </h2>
            <div className="space-y-6 text-lead text-muted-foreground">
              {websiteContent.team.description.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
              <div className="space-y-4 pt-6">
                {websiteContent.team.highlights.map((highlight, index) => (
                  <div key={index} className="flex items-center space-x-4">
                    <div className="w-2 h-2 bg-accent rounded-full" />
                    <span className="text-accent font-semibold text-body">{highlight}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TeamSection;