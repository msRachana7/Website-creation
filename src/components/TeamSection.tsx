import teamCollaboration from '@/assets/team-collaboration.jpg';

const TeamSection = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-20">
          {/* Image */}
          <div className="lg:w-1/2">
            <div className="relative group">
              <img
                src={teamCollaboration}
                alt="Team Collaboration"
                className="w-full rounded-3xl shadow-brand transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-primary opacity-10 rounded-3xl group-hover:opacity-20 transition-opacity duration-500" />
            </div>
          </div>

          {/* Content */}
          <div className="lg:w-1/2">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-10 font-sarabun">
              Creative, Advisory & 
              <span className="text-accent"> Collaborative</span>
            </h2>
            <div className="space-y-8 text-lg text-muted-foreground leading-relaxed">
              <p className="font-sarabun font-light text-xl">
                Our team brings together diverse expertise in strategy, technology, and innovation 
                to drive meaningful transformation for your business.
              </p>
              <p className="font-sarabun font-light text-xl">
                We believe in the power of collaboration, combining our deep industry knowledge 
                with your unique business context to create solutions that truly amplify outcomes.
              </p>
              <div className="space-y-4 pt-6">
                <div className="flex items-center space-x-4">
                  <div className="w-3 h-3 bg-accent rounded-full shadow-accent" />
                  <span className="text-accent font-semibold font-sarabun text-lg">Innovation-Driven</span>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-3 h-3 bg-accent rounded-full shadow-accent" />
                  <span className="text-accent font-semibold font-sarabun text-lg">Results-Focused</span>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-3 h-3 bg-accent rounded-full shadow-accent" />
                  <span className="text-accent font-semibold font-sarabun text-lg">Client-Centric</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TeamSection;