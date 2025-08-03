// Services Page CMS Content
export const servicesCMS = {
  hero: {
    title: "Explore What We Do",
    subtitle: "Comprehensive solutions for your digital transformation journey",
    description: "From strategy to implementation, we provide end-to-end services that drive meaningful business outcomes and lasting competitive advantage."
  },
  overview: {
    title: "Leverage our END to END experience gained across the years delivering many complex programs across the clouds to blueprint your strategic programs",
    subtitle: "Right from 'what to do', 'when to do' and 'how to do'",
    deliveryTitle: "DELIVERY SERVICES",
    deliveryServices: ["IMPLEMENTATION", "INTEGRATION", "DATA STRATEGY", "CHANGE MANAGEMENT"],
    process: ["ESTABLISH", "MOBILISE", "OPTIMISE"],
    description1: "Realise customer experience vision with a results-driven, hybrid Salesforce delivery model that combines local expertise with global development capacities.",
    description2: "Integrate your Salesforce-based systems with customer-facing and back-office systems to deliver superior customer experience across all channels."
  },
  serviceCategories: [
    {
      id: "crm-applications",
      name: "CRM Applications",
      icon: "Users",
      shortDescription: "Customer-centric solutions that drive engagement",
      fullDescription: "Transform customer relationships with comprehensive CRM solutions that integrate sales, marketing, and service operations for enhanced customer experience and business growth.",
      keyOfferings: [
        "Salesforce Implementation & Customization",
        "Customer Journey Mapping",
        "Sales Process Automation",
        "Customer Service Platforms",
        "Marketing Automation",
        "Analytics & Reporting"
      ],
      technologies: ["Salesforce", "Microsoft Dynamics", "HubSpot", "Custom CRM Solutions"],
      benefits: [
        "Increased Sales Productivity",
        "Enhanced Customer Satisfaction",
        "Improved Marketing ROI",
        "Streamlined Service Operations"
      ],
      images: {
        hero: "@/assets/service-crm-analytics.jpg",
        dashboard: "@/assets/crm-abstract-dashboard.jpg"
      }
    },
    {
      id: "data-devops-ai",
      name: "Data, DevOps & AI",
      icon: "Database",
      shortDescription: "AI-driven enterprise automation and data intelligence",
      fullDescription: "Harness the power of data and artificial intelligence to automate processes, gain insights, and drive intelligent decision-making across your organization.",
      keyOfferings: [
        "Data Architecture & Engineering",
        "AI/ML Model Development",
        "DevOps & CI/CD Implementation",
        "Cloud Migration & Optimization",
        "Predictive Analytics",
        "Automated Testing Frameworks"
      ],
      technologies: ["AWS", "Azure", "Google Cloud", "Databricks", "Kubernetes", "Docker", "TensorFlow", "PyTorch"],
      benefits: [
        "Accelerated Time to Market",
        "Improved Data Quality",
        "Enhanced Operational Efficiency",
        "Predictive Business Insights"
      ],
      images: {
        hero: "@/assets/data-pipelines-abstract.jpg",
        infrastructure: "@/assets/industry-server-infrastructure.jpg"
      }
    },
    {
      id: "enterprise-integration",
      name: "Enterprise Integration",
      icon: "Link",
      shortDescription: "Seamless system connectivity and data flow",
      fullDescription: "Connect disparate systems and applications to create a unified digital ecosystem that enables seamless data flow and process automation across your enterprise.",
      keyOfferings: [
        "API Development & Management",
        "System Integration Architecture",
        "Data Synchronization",
        "Legacy System Modernization",
        "Microservices Architecture",
        "Event-Driven Architecture"
      ],
      technologies: ["MuleSoft", "Dell Boomi", "Apache Kafka", "REST APIs", "GraphQL", "Microservices"],
      benefits: [
        "Reduced Manual Processes",
        "Improved Data Consistency",
        "Enhanced System Performance",
        "Increased Operational Agility"
      ],
      images: {
        hero: "@/assets/service-integration.jpg",
        network: "@/assets/industry-innovation-network.jpg"
      }
    },
    {
      id: "digital-experience",
      name: "Digital Experience",
      icon: "Smartphone",
      shortDescription: "User-centric digital platforms and experiences",
      fullDescription: "Create compelling digital experiences that engage users, drive conversion, and build lasting relationships through intuitive design and seamless functionality.",
      keyOfferings: [
        "Web & Mobile Application Development",
        "User Experience Design",
        "Content Management Systems",
        "E-commerce Platforms",
        "Progressive Web Apps",
        "Digital Asset Management"
      ],
      technologies: ["React", "Angular", "React Native", "Flutter", "Shopify", "WordPress", "Drupal"],
      benefits: [
        "Enhanced User Engagement",
        "Improved Conversion Rates",
        "Better Brand Experience",
        "Increased Customer Loyalty"
      ],
      images: {
        hero: "@/assets/hero-collaboration.jpg",
        dashboard: "@/assets/service-cloud-dashboard.jpg"
      }
    },
    {
      id: "marketing",
      name: "Marketing",
      icon: "Megaphone",
      shortDescription: "Data-driven marketing automation and personalization",
      fullDescription: "Amplify your marketing impact with intelligent automation, personalization engines, and data-driven strategies that deliver measurable results and ROI.",
      keyOfferings: [
        "Marketing Automation Platforms",
        "Customer Segmentation & Targeting",
        "Campaign Management",
        "Lead Generation & Nurturing",
        "Marketing Analytics",
        "Personalization Engines"
      ],
      technologies: ["Marketo", "Pardot", "HubSpot", "Adobe Marketing Cloud", "Google Analytics", "Mailchimp"],
      benefits: [
        "Higher Lead Quality",
        "Improved Campaign ROI",
        "Enhanced Customer Insights",
        "Automated Lead Nurturing"
      ],
      images: {
        hero: "@/assets/hero-business-abstract.jpg",
        analytics: "@/assets/industry-analytics-dashboard.jpg"
      }
    }
  ],
  process: {
    title: "Our Proven Methodology",
    description: "A structured approach that ensures successful delivery and sustainable outcomes.",
    phases: [
      {
        name: "ESTABLISH",
        description: "Foundation setting and requirement gathering",
        activities: ["Stakeholder Alignment", "Requirement Analysis", "Solution Architecture", "Project Planning"]
      },
      {
        name: "MOBILISE",
        description: "Implementation and development phase",
        activities: ["Development & Configuration", "Testing & Quality Assurance", "User Training", "Change Management"]
      },
      {
        name: "OPTIMISE",
        description: "Launch and continuous improvement",
        activities: ["Go-Live Support", "Performance Monitoring", "User Adoption", "Continuous Enhancement"]
      }
    ]
  },
  images: {
    strategy: "@/assets/service-strategy-abstract.jpg",
    delivery: "@/assets/service-delivery-abstract.jpg",
    managed: "@/assets/service-managed-abstract.jpg",
    product: "@/assets/service-product-abstract.jpg",
    cloudDashboard: "@/assets/service-cloud-dashboard.jpg",
    integration: "@/assets/service-integration.jpg",
    crmAnalytics: "@/assets/service-crm-analytics.jpg"
  }
};