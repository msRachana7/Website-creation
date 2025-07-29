import teamCollaboration from '@/assets/team-collaboration-abstract.jpg';
import { cmsContent } from '@/lib/cms';

const TeamSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="py-8"></div>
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
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-8 font-sarabun">
              {cmsContent.team.title}
            </h2>
            <div className="space-y-6 text-base md:text-lg text-muted-foreground leading-relaxed font-sarabun">
              <p>
                {cmsContent.team.description1}
              </p>
              <p>
                {cmsContent.team.description2}
              </p>
              {cmsContent.team.features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-4 pt-2">
                  <div className="w-2 h-2 bg-accent rounded-full" />
                  <span className="text-accent font-semibold">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TeamSection;