import { useState, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

const Navigation = () => {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (location.pathname === '/') {
        // Find the "Creative, Advisory & Collaborative" section by searching through h2 elements
        const h2Elements = document.querySelectorAll('h2');
        let teamSection = null;
        
        for (const h2 of h2Elements) {
          if (h2.textContent?.includes('Creative, Advisory & Collaborative')) {
            teamSection = h2;
            break;
          }
        }
        
        if (teamSection) {
          const sectionTop = teamSection.getBoundingClientRect().top;
          setScrolled(sectionTop < 100); // Switch color before reaching the section
        } else {
          // Fallback: check if scrolled past 600px
          setScrolled(window.scrollY > 600);
        }
      }
    };

    if (location.pathname === '/') {
      window.addEventListener('scroll', handleScroll);
      handleScroll(); // Check initial state
    } else {
      setScrolled(false);
    }

    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  const menuItems = [
    { name: 'Home', href: '/' },
    { 
      name: 'Industries', 
      href: '/industries',
      dropdown: [
        'Telecommunications',
        'Public Sector',
        'Financial Services',
        'Manufacturing',
        'Retail & Commerce',
        'Pharmaceuticals & Life Sciences',
        'Engineering',
        'Services'
      ]
    },
    { 
      name: 'Services', 
      href: '/services',
      dropdown: [
        'CRM Applications',
        'Data, DevOps & AI',
        'Enterprise Integration',
        'Digital Experience',
        'Marketing'
      ]
    },
    { 
      name: 'Labs & Incubation', 
      href: '/labs',
      dropdown: ['CRM Labs', 'Data Labs']
    },
    { name: 'Blog', href: '/blog' },
    { name: 'About Us', href: '/about' },
  ];

  const handleDropdownClick = (parentItem: string, dropdownItem: string) => {
    setActiveDropdown(null);
    
    if (parentItem === 'Industries') {
      if (location.pathname !== '/industries') {
        navigate('/industries');
        // Wait for navigation then handle industry selection
        setTimeout(() => {
          // Set selected industry in Industries page and scroll
          const industryMap: { [key: string]: string } = {
            'Telecommunications': 'Telecommunications',
            'Public Sector': 'Public Sector',
            'Financial Services': 'Financial Services',
            'Manufacturing': 'Manufacturing',
            'Retail & Commerce': 'Retail & Commerce',
            'Pharmaceuticals & Life Sciences': 'Pharmaceuticals & Life Sciences',
            'Engineering': 'Engineering',
            'Services': 'Services'
          };
          
          const targetIndustry = industryMap[dropdownItem];
          if (targetIndustry) {
            // Trigger industry selection by dispatching a custom event
            window.dispatchEvent(new CustomEvent('selectIndustry', { detail: targetIndustry }));
          }
          
          const element = document.getElementById('industry-selector');
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        }, 100);
      } else {
        // Same page navigation
        const industryMap: { [key: string]: string } = {
          'Telecommunications': 'Telecommunications',
          'Public Sector': 'Public Sector',
          'Financial Services': 'Financial Services',
          'Manufacturing': 'Manufacturing',
          'Retail & Commerce': 'Retail & Commerce',
          'Pharmaceuticals & Life Sciences': 'Pharmaceuticals & Life Sciences',
          'Engineering': 'Engineering',
          'Services': 'Services'
        };
        
        const targetIndustry = industryMap[dropdownItem];
        if (targetIndustry) {
          window.dispatchEvent(new CustomEvent('selectIndustry', { detail: targetIndustry }));
        }
        
        const element = document.getElementById('industry-selector');
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
    } else if (parentItem === 'Services') {
      if (location.pathname !== '/services') {
        navigate('/services');
        setTimeout(() => {
          // Map dropdown items to service names
          const serviceMap: { [key: string]: string } = {
            'CRM Applications': 'CRM Applications',
            'Data, DevOps & AI': 'Data, DevOps & AI',
            'Enterprise Integration': 'Enterprise Integration',
            'Digital Experience': 'Digital Experience',
            'Marketing': 'Marketing'
          };
          
          const targetService = serviceMap[dropdownItem];
          if (targetService) {
            window.dispatchEvent(new CustomEvent('selectService', { detail: targetService }));
          }
          
          const element = document.getElementById('service-selector');
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        }, 100);
      } else {
        const serviceMap: { [key: string]: string } = {
          'CRM Applications': 'CRM Applications',
          'Data, DevOps & AI': 'Data, DevOps & AI',
          'Enterprise Integration': 'Enterprise Integration',
          'Digital Experience': 'Digital Experience',
          'Marketing': 'Marketing'
        };
        
        const targetService = serviceMap[dropdownItem];
        if (targetService) {
          window.dispatchEvent(new CustomEvent('selectService', { detail: targetService }));
        }
        
        const element = document.getElementById('service-selector');
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
    } else if (parentItem === 'Labs & Incubation') {
      if (location.pathname !== '/labs') {
        navigate('/labs');
        setTimeout(() => {
          const sectionId = dropdownItem === 'CRM Labs' ? 'crm-labs' : 'data-labs';
          const element = document.getElementById(sectionId);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        }, 100);
      } else {
        const sectionId = dropdownItem === 'CRM Labs' ? 'crm-labs' : 'data-labs';
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }
  };

  const isHomePage = location.pathname === '/';
  const navBgClass = isHomePage 
    ? (scrolled ? 'bg-[#10054C]/95' : 'bg-white/95')
    : 'bg-[#10054C]/95';

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 ${navBgClass} backdrop-blur-sm border-b border-border transition-all duration-500 ease-in-out`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="/" className="cursor-pointer relative -ml-2 flex items-center h-16">
              <img 
                src="/lovable-uploads/59d382d7-7356-41c6-8cbd-21a086fb6226.png"
                alt="Alphaleo Logo" 
                className={`h-10 w-auto transition-all duration-700 ease-in-out ${
                  isHomePage && !scrolled ? 'opacity-100' : 'opacity-0'
                }`}
                style={{ backgroundColor: isHomePage && !scrolled ? 'white' : '#10054C' }}
              />
              <img 
                src="/lovable-uploads/fd28eae5-4b8c-4345-bd0c-13c3c637d107.png"
                alt="Alphaleo Logo" 
                className={`h-10 w-auto transition-all duration-700 ease-in-out absolute top-1/2 left-0 transform -translate-y-1/2 ${
                  isHomePage && !scrolled ? 'opacity-0' : 'opacity-100'
                }`}
                style={{ backgroundColor: '#10054C' }}
              />
            </a>
          </div>

          {/* Navigation Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {menuItems.map((item) => (
              <div
                key={item.name}
                className="relative"
                onMouseEnter={() => {
                  if (item.dropdown) {
                    setActiveDropdown(item.name);
                  }
                }}
                onMouseLeave={() => {
                  setTimeout(() => setActiveDropdown(null), 1500); // 1.5 seconds delay
                }}
              >
                <a
                  href={item.href}
                  className={`flex items-center transition-colors duration-200 font-medium ${
                    isHomePage 
                      ? (scrolled ? 'text-white hover:text-golden-yellow' : 'text-foreground hover:text-accent')
                      : 'text-white hover:text-golden-yellow'
                  }`}
                >
                  {item.name}
                  {item.dropdown && (
                    <ChevronDown className="ml-1 h-4 w-4" />
                  )}
                </a>
                
                {/* Dropdown Menu */}
                {item.dropdown && activeDropdown === item.name && (
                  <div className="absolute top-full left-0 mt-2 w-56 bg-popover border border-border rounded-lg shadow-brand z-50">
                    <div className="py-2">
                      {item.dropdown.map((dropdownItem) => (
                        <button
                          key={dropdownItem}
                          onClick={() => handleDropdownClick(item.name, dropdownItem)}
                          className="w-full text-left block px-4 py-2 text-sm text-popover-foreground hover:bg-accent hover:text-accent-foreground transition-colors duration-200"
                        >
                          {dropdownItem}
                        </button>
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
              className={`inline-flex items-center justify-center p-2 rounded-md transition-colors duration-200 ${
                isHomePage 
                  ? (scrolled ? 'text-white hover:text-golden-yellow hover:bg-white/10' : 'text-foreground hover:text-accent hover:bg-accent/10')
                  : 'text-white hover:text-golden-yellow hover:bg-white/10'
              }`}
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