const Footer = () => {
  return (
    <footer className="bg-deep-indigo text-white py-16">
      <div className="container mx-auto px-6">
        {/* Acknowledgment Section */}
        <div className="mb-12">
          <div className="max-w-4xl">
            <p className="text-sm md:text-base text-white/90 leading-relaxed font-sarabun">
              We acknowledge the traditional custodians of the land and waters and their knowledge 
              of the places where we gather to collaborate and strengthen communities. In our work, 
              we recognise the importance of Country, not just as a place, but how it also maintains 
              community, family, kin, lore and language. We pay our respects to Elders past and present.
            </p>
          </div>
        </div>

        {/* Company Info */}
        <div className="border-t border-white/20 pt-8">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Company */}
            <div>
              <h4 className="text-xl md:text-2xl font-bold bg-gradient-accent bg-clip-text text-transparent mb-4 font-sarabun">
                Alphaleo
              </h4>
              <p className="text-sm md:text-base text-white/80 font-sarabun">
                Amplifying business outcomes through expert advisory, 
                innovative solutions, and transformational delivery.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h5 className="text-base md:text-lg font-bold text-golden-yellow mb-4 font-sarabun">Quick Links</h5>
              <ul className="space-y-2">
                <li><a href="#" className="text-sm md:text-base text-white/80 hover:text-golden-yellow transition-colors font-sarabun">Services</a></li>
                <li><a href="#" className="text-sm md:text-base text-white/80 hover:text-golden-yellow transition-colors font-sarabun">Industries</a></li>
                <li><a href="#" className="text-sm md:text-base text-white/80 hover:text-golden-yellow transition-colors font-sarabun">About Us</a></li>
                <li><a href="#" className="text-sm md:text-base text-white/80 hover:text-golden-yellow transition-colors font-sarabun">Contact</a></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h5 className="text-base md:text-lg font-bold text-golden-yellow mb-4 font-sarabun">Get in Touch</h5>
              <div className="space-y-2 text-sm md:text-base text-white/80 font-sarabun">
                <p>info@alphaleo.com</p>
                <p>+61 (0) 123 456 789</p>
                <p>Australia | India | Global</p>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="text-center text-white/60 text-xs md:text-sm mt-8 pt-8 border-t border-white/20 font-sarabun">
            <p>&copy; 2024 Alphaleo. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;