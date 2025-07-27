import { websiteContent } from '@/data/cms';

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0">
            <h3 className="text-2xl font-bold bg-gradient-accent bg-clip-text text-transparent">
              {websiteContent.navigation.logo}
            </h3>
          </div>
          
          <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-8">
            {websiteContent.footer.links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-caption hover:text-accent transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
        
        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center">
          <p className="text-caption text-primary-foreground/80">
            {websiteContent.footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;