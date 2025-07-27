import teamCollaboration from '@/assets/team-collaboration.jpg';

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
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-8">
              Creative, Advisory & 
              <span className="text-accent"> Collaborative</span>
            </h2>
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                Our team brings together diverse expertise in strategy, technology, and innovation 
                to drive meaningful transformation for your business.
              </p>
              <p>
                We believe in the power of collaboration, combining our deep industry knowledge 
                with your unique business context to create solutions that truly amplify outcomes.
              </p>
              <div className="flex items-center space-x-4 pt-6">
                <div className="w-2 h-2 bg-accent rounded-full" />
                <span className="text-accent font-semibold">Innovation-Driven</span>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-2 h-2 bg-accent rounded-full" />
                <span className="text-accent font-semibold">Results-Focused</span>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-2 h-2 bg-accent rounded-full" />
                <span className="text-accent font-semibold">Client-Centric</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TeamSection;