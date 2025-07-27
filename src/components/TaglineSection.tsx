import { websiteContent } from '@/data/cms';

const TaglineSection = () => {
  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-foreground mb-6">
          {websiteContent.tagline.title}
        </h2>
        <p className="text-lead text-muted-foreground max-w-3xl mx-auto">
          {websiteContent.tagline.subtitle}
        </p>
      </div>
    </section>
  );
};

export default TaglineSection;