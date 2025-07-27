import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const Navigation = () => {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const menuItems = [
    { name: 'Home', href: '/' },
    { 
      name: 'Industries', 
      href: '/industries',
      dropdown: ['Financial Services', 'Healthcare', 'Automotive', 'Technology']
    },
    { 
      name: 'Services', 
      href: '/services',
      dropdown: ['Strategy & Advisory', 'Delivery Services', 'Managed Services', 'Product Development']
    },
    { name: 'Labs & Incubation', href: '/labs' },
    { name: 'Blog', href: '/blog' },
    { name: 'About Us', href: '/about' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/96 backdrop-blur-md border-b border-border/50 shadow-soft">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-18">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-2xl md:text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent font-sarabun">
              Alphaleo
            </h1>
          </div>

          {/* Navigation Menu */}
          <div className="hidden md:flex items-center space-x-10">
            {menuItems.map((item) => (
              <div
                key={item.name}
                className="relative group"
                onMouseEnter={() => item.dropdown && setActiveDropdown(item.name)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <a
                  href={item.href}
                  className="flex items-center text-foreground hover:text-accent transition-all duration-300 font-medium font-sarabun py-2 px-1 relative group"
                >
                  {item.name}
                  {item.dropdown && (
                    <ChevronDown className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:rotate-180" />
                  )}
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
                </a>
                
                {/* Dropdown Menu */}
                {item.dropdown && activeDropdown === item.name && (
                  <div className="absolute top-full left-0 mt-3 w-64 bg-popover/98 backdrop-blur-md border border-border/50 rounded-xl shadow-brand z-50 overflow-hidden animate-fade-in">
                    <div className="py-3">
                      {item.dropdown.map((dropdownItem) => (
                        <a
                          key={dropdownItem}
                          href="#"
                          className="block px-6 py-3 text-sm text-popover-foreground hover:bg-accent/10 hover:text-accent transition-all duration-200 font-sarabun hover:translate-x-1"
                        >
                          {dropdownItem}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              type="button"
              className="inline-flex items-center justify-center p-3 rounded-lg text-foreground hover:text-accent hover:bg-accent/10 transition-all duration-300 hover:scale-105"
            >
              <span className="sr-only">Open main menu</span>
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;