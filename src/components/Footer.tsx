const Footer = () => {
  return (
    <footer className="bg-deep-indigo text-white py-16">
      <div className="container mx-auto px-6">
        {/* AU/Global Region Section */}
        <div className="mb-12">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6 mb-6">
            <h3 className="text-lg md:text-xl font-bold text-golden-yellow font-sarabun">AU/Global Region</h3>
            <div className="flex gap-4">
              {/* Aboriginal Flag */}
              <div className="w-12 h-8 bg-gradient-to-r from-black via-red-600 to-golden-yellow rounded-sm" />
              {/* Torres Strait Islander Flag */}
              <div className="w-12 h-8 bg-gradient-to-b from-blue-600 via-white to-green-600 rounded-sm relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-2 h-2 bg-black rounded-full" />
                </div>
              </div>
            </div>
          </div>
          
          <div className="max-w-4xl">
            <p className="text-sm md:text-base text-white/90 leading-relaxed font-sarabun">
              We acknowledge the traditional custodians of the land and waters and their knowledge 
              of the places where we gather to collaborate and strengthen communities. In our work, 
              we recognise the importance of Country, not just as a place, but how it also maintains 
              community, family, kin, lore and language. We pay our respects to Elders past and present.
            </p>
          </div>
        </div>

        {/* IN Region Section */}
        <div className="mb-12">
          <h3 className="text-lg md:text-xl font-bold text-golden-yellow mb-4 font-sarabun">IN Region</h3>
          <div className="flex items-center gap-4">
            {/* Indian Flag Colors */}
            <div className="w-12 h-8 bg-gradient-to-b from-orange-500 via-white to-green-600 rounded-sm relative">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-3 h-3 border border-blue-800 rounded-full" />
              </div>
            </div>
            <span className="text-sm md:text-base text-white/90 font-medium font-sarabun">Make in India</span>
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