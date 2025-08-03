// Industries Page CMS Content
export const industriesCMS = {
  hero: {
    title: "Industry Expertise",
    subtitle: "Empowering global sectors with innovative solutions",
    description: "We serve diverse industries with specialized solutions tailored to meet unique sector challenges and regulatory requirements."
  },
  sectors: [
    {
      id: "telecommunications",
      name: "Telecommunications",
      icon: "Radio",
      shortDescription: "Next-generation connectivity solutions",
      fullDescription: "Transforming telecommunications infrastructure with AI-powered network optimization, 5G deployment strategies, and customer experience platforms that enable seamless connectivity across global markets.",
      keyServices: ["Network Optimization", "5G Implementation", "Customer Analytics", "IoT Integration"],
      caseStudies: ["Global Carrier Transformation", "Rural Connectivity Initiative"],
      images: {
        hero: "@/assets/industries-technology.jpg",
        dashboard: "@/assets/industry-analytics-dashboard.jpg"
      }
    },
    {
      id: "public-sector",
      name: "Public Sector",
      icon: "Building",
      shortDescription: "Citizen-centric digital government",
      fullDescription: "Modernizing public services through digital transformation initiatives that enhance citizen engagement, streamline government operations, and improve service delivery across all levels of government.",
      keyServices: ["Digital Services Platform", "Citizen Engagement", "Process Automation", "Data Analytics"],
      caseStudies: ["Smart City Initiative", "Healthcare System Integration"],
      images: {
        hero: "@/assets/industries-collaboration-abstract.jpg",
        infrastructure: "@/assets/industry-server-infrastructure.jpg"
      }
    },
    {
      id: "financial-services",
      name: "Financial Services",
      icon: "DollarSign",
      shortDescription: "Digital banking and fintech solutions",
      fullDescription: "Revolutionizing financial services with secure, scalable platforms that enable digital banking, regulatory compliance, and enhanced customer experiences in the evolving fintech landscape.",
      keyServices: ["Digital Banking Platform", "Risk Management", "Compliance Automation", "Customer Onboarding"],
      caseStudies: ["Regional Bank Digital Transformation", "Fintech Startup Platform"],
      images: {
        hero: "@/assets/hero-banking.jpg",
        analytics: "@/assets/industry-analytics-dashboard.jpg"
      }
    },
    {
      id: "manufacturing",
      name: "Manufacturing",
      icon: "Factory",
      shortDescription: "Smart factory and IoT integration",
      fullDescription: "Driving Industry 4.0 transformation with intelligent manufacturing systems, predictive maintenance solutions, and integrated supply chain management that optimize production efficiency.",
      keyServices: ["Smart Factory Solutions", "Predictive Maintenance", "Supply Chain Optimization", "Quality Management"],
      caseStudies: ["Automotive Plant Digitization", "Pharma Manufacturing Compliance"],
      images: {
        hero: "@/assets/industries-transformation-abstract.jpg",
        network: "@/assets/industry-innovation-network.jpg"
      }
    },
    {
      id: "retail-commerce",
      name: "Retail & Commerce",
      icon: "ShoppingCart",
      shortDescription: "Omnichannel customer experiences",
      fullDescription: "Creating seamless retail experiences through omnichannel platforms, personalized customer journeys, and data-driven insights that drive sales and customer loyalty.",
      keyServices: ["Omnichannel Platform", "Customer Personalization", "Inventory Management", "Point of Sale Systems"],
      caseStudies: ["Fashion Retailer Transformation", "Grocery Chain Integration"],
      images: {
        hero: "@/assets/hero-business.jpg",
        dashboard: "@/assets/service-crm-analytics.jpg"
      }
    },
    {
      id: "pharmaceuticals-life-sciences",
      name: "Pharmaceuticals & Life Sciences",
      icon: "Heart",
      shortDescription: "Patient-centered digital health platforms",
      fullDescription: "Advancing healthcare delivery through digital health platforms, clinical trial management systems, and patient engagement solutions that improve outcomes and accelerate research.",
      keyServices: ["Clinical Trial Management", "Patient Engagement", "Regulatory Compliance", "Drug Discovery Analytics"],
      caseStudies: ["Global Pharma CRM Implementation", "Clinical Research Platform"],
      images: {
        hero: "@/assets/hero-healthcare.jpg",
        collaboration: "@/assets/team-collaboration-diverse.jpg"
      }
    },
    {
      id: "engineering",
      name: "Engineering",
      icon: "Wrench",
      shortDescription: "Sustainable energy management systems",
      fullDescription: "Engineering the future with sustainable technology solutions, energy management systems, and infrastructure optimization that support environmental goals and operational efficiency.",
      keyServices: ["Energy Management", "Infrastructure Optimization", "Environmental Monitoring", "Project Management"],
      caseStudies: ["Renewable Energy Platform", "Smart Grid Implementation"],
      images: {
        hero: "@/assets/industries-technology.jpg",
        infrastructure: "@/assets/industry-server-infrastructure.jpg"
      }
    },
    {
      id: "services",
      name: "Services",
      icon: "Users",
      shortDescription: "Professional services automation",
      fullDescription: "Streamlining professional services delivery through automation, resource optimization, and client engagement platforms that enhance service quality and operational efficiency.",
      keyServices: ["Resource Management", "Client Portal", "Project Automation", "Performance Analytics"],
      caseStudies: ["Consulting Firm Platform", "Legal Services Automation"],
      images: {
        hero: "@/assets/team-collaboration.jpg",
        network: "@/assets/industry-innovation-network.jpg"
      }
    }
  ],
  partnerships: {
    title: "Industry Partnerships",
    description: "We collaborate with industry leaders to create solutions that address sector-specific challenges and opportunities in the digital economy.",
    partners: [
      { name: "Databricks", logo: "/lovable-uploads/e578b8ed-b87f-4543-a91c-768cd9d9cd9b.png" },
      { name: "Salesforce", logo: "/lovable-uploads/0d2e74c1-40bc-40f1-a4bb-c7f204f91eb9.png" },
      { name: "JFrog", logo: "/lovable-uploads/29bbcf19-4fae-4a0f-a338-014019048dce.png" },
      { name: "HCL Volt MX", logo: "/lovable-uploads/4402bb21-60a4-4fce-a5d4-d2fc9bf2bf30.png" }
    ]
  },
  insights: {
    title: "Industry Insights",
    description: "Stay ahead with our latest research and insights on industry trends, emerging technologies, and best practices.",
    articles: [
      {
        title: "The Future of Digital Transformation in Manufacturing",
        excerpt: "Exploring how Industry 4.0 technologies are reshaping manufacturing processes and supply chains.",
        category: "Manufacturing",
        readTime: "5 min read"
      },
      {
        title: "Regulatory Compliance in Financial Services",
        excerpt: "Navigating the complex landscape of financial regulations with technology solutions.",
        category: "Financial Services",
        readTime: "7 min read"
      },
      {
        title: "Patient-Centric Care in the Digital Age",
        excerpt: "How digital health platforms are transforming patient engagement and care delivery.",
        category: "Healthcare",
        readTime: "6 min read"
      }
    ]
  }
};