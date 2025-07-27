// Content Management System for Alphaleo website
export const websiteContent = {
  navigation: {
    logo: "Alphaleo",
    menuItems: [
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
    ]
  },
  
  hero: {
    title: {
      prefix: "We are",
      highlights: [
        { text: "Advisors", color: "golden-yellow" },
        { text: "Architects", color: "bright-purple" },
        { text: "Implementors", color: "golden-yellow" },
        { text: "Problem Solvers", color: "bright-purple" }
      ]
    },
    description: [
      "Our customers have engaged in business to technology definitions, market scan and selection, draw blueprints, create and drive transformation initiatives through to managed services for all aspects of CRM & Digital investments.",
      "We put all our enterprise experience & learnings to full use and deliver exceptional business outcomes!"
    ],
    images: [
      { alt: 'Smart Transport Solutions' },
      { alt: 'Digital Banking Solutions' },
      { alt: 'Healthcare Technology' },
    ]
  },

  tagline: {
    title: "Transforming Businesses Through Technology Excellence",
    subtitle: "Empowering organizations with innovative solutions that drive growth and operational efficiency"
  },

  team: {
    title: "Creative, Advisory &",
    highlight: "Collaborative",
    description: [
      "Our team brings together diverse expertise in strategy, technology, and innovation to drive meaningful transformation for your business.",
      "We believe in the power of collaboration, combining our deep industry knowledge with your unique business context to create solutions that truly amplify outcomes."
    ],
    highlights: [
      "Innovation-Driven",
      "Results-Focused", 
      "Client-Centric"
    ]
  },

  services: {
    title: "Explore What We Do",
    cards: [
      {
        title: "Strategy & Advisory",
        description: "Blueprint your strategic programs with our end-to-end experience",
        features: ["Market Analysis", "Technology Selection", "Roadmap Planning"]
      },
      {
        title: "Delivery Services", 
        description: "Results-driven hybrid delivery model combining local and global expertise",
        features: ["Implementation", "Integration", "Change Management"]
      },
      {
        title: "Managed Services",
        description: "Ongoing optimization and support for your CRM and digital investments", 
        features: ["24/7 Support", "Performance Monitoring", "Continuous Improvement"]
      },
      {
        title: "Product Development",
        description: "Custom solutions tailored to your unique business requirements",
        features: ["Custom Applications", "API Development", "Data Solutions"]
      }
    ],
    detailed: {
      title: "Leverage our END to END experience gained across the years delivering many complex programs across the clouds to blueprint your strategic programs",
      subtitle: "Right from 'what to do', 'when to do' and 'how to do'",
      deliveryServices: {
        title: "DELIVERY SERVICES",
        items: ["IMPLEMENTATION", "INTEGRATION", "DATA STRATEGY", "CHANGE MANAGEMENT"],
        process: ["ESTABLISH", "MOBILISE", "OPTIMISE"],
        description: [
          "Realise customer experience vision with a results-driven, hybrid Salesforce delivery model that combines local expertise with global development capacities.",
          "Integrate your Salesforce-based systems with customer-facing and back-office systems to deliver superior customer experience across all channels."
        ]
      }
    }
  },

  footer: {
    copyright: `© ${new Date().getFullYear()} Alphaleo. All rights reserved.`,
    links: [
      { name: "Privacy Policy", href: "/privacy" },
      { name: "Terms of Service", href: "/terms" },
      { name: "Contact", href: "/contact" }
    ]
  }
};