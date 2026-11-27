import { siteData } from './siteData.js';

export const chatbotKnowledge = {
  welcomeMessage: "Hello! Welcome to InfoTak Solutions. How can we help your business today?",

  quickReplies: [
    "Explore Our Services",
    "Find the Right Business Solution",
    "Request a Demo",
    "Get a Quote",
    "Customer Support",
    "Talk to Our Team",
  ],

  fallbackMessage: "Our team would be happy to assist you further. Please connect with us for personalised support.",

  company: {
    name: siteData.brand.name,
    founder: siteData.about.founder.name,
    founderRole: siteData.about.founder.role,
    description: siteData.hero.subheadline,
    legalStatus: "Udyam Registration – Micro, Small & Medium Enterprises (MSME), Government of India.",
    governingLaw: "Government of India, State of Tamil Nadu. Jurisdiction: Courts of Chennai, Tamil Nadu.",
    locationNote: "InfoTak Solutions operates from Chennai, Tamil Nadu, India. The official website does not publish a physical street address. You can connect directly via phone, email, or our contact form.",
  },

  contact: {
    phone: siteData.contact.phoneValue,
    phoneTel: siteData.brand.phoneTel,
    email: siteData.contact.emailValue,
    linkedin: siteData.contact.linkedinUrl,
    contactFormAnchor: "/#contact",
  },

  process: [
    {
      step: "01",
      title: "Make an Appointment",
      description: "Schedule a consultation with our experts to discuss your project requirements and goals.",
    },
    {
      step: "02",
      title: "Get a Demo of Your Structure",
      description: "Receive a comprehensive demo showcasing the proposed architecture and design for your solution.",
    },
    {
      step: "03",
      title: "We Proceed with the Project",
      description: "Our team brings your vision to life with regular updates and seamless collaboration throughout development.",
    },
  ],

  services: siteData.services.items.map((item) => ({
    title: item.title,
    description: item.description,
    tags: item.tags,
    options: item.options.items,
    whatWeProvide: item.provide.items,
    flexibility: item.flexibility.text,
  })),

  recommendations: [
    {
      id: "call-automation",
      keywords: ["customer calls", "call automation", "voice", "telephony"],
      serviceTitle: "AI Building",
      relevantOptions: "Process Automation, Chatbot Development",
      reason: "Our AI Building service provides Process Automation and Chatbot Development. Our team can confirm the details for your call automation and voice requirements.",
    },
    {
      id: "erp-workflow",
      keywords: ["inventory", "operations", "erp", "accounting", "workflow"],
      serviceTitle: "Software Development",
      relevantOptions: "ERP Solutions, Workflow Automation",
      reason: "Our Software Development service delivers tailored ERP Solutions and Workflow Automation designed to streamline operations and scale with your growth.",
    },
    {
      id: "crm-sales",
      keywords: ["customer", "customers", "sales", "leads", "crm"],
      serviceTitle: "Software Development",
      relevantOptions: "CRM Systems",
      reason: "Our Software Development service includes custom CRM Systems designed to manage client relationships, track leads, and solve your unique business challenges.",
    },
    {
      id: "iot-bms",
      keywords: ["building", "sensors", "iot", "devices", "bms", "fleet", "hardware"],
      serviceTitle: "Hardware Integration",
      relevantOptions: "Smart Building Solutions, Sensor Networks, IoT Device Integration",
      reason: "Our Hardware Integration service specializes in Smart Building Solutions, Sensor Networks, IoT Device Integration, and Real-time Monitoring.",
    },
    {
      id: "app-development",
      keywords: ["mobile app", "android", "ios", "app", "mobile"],
      serviceTitle: "App Development",
      relevantOptions: "Native iOS Apps, Native Android Apps, Cross-Platform Solutions",
      reason: "Our App Development service creates native and cross-platform mobile applications designed to engage users across iOS and Android.",
    },
    {
      id: "web-development",
      keywords: ["website", "ecommerce", "web", "portal", "dashboard"],
      serviceTitle: "Web Development",
      relevantOptions: "E-commerce Platforms, Corporate Websites, Progressive Web Apps",
      reason: "Our Web Development service delivers modern, responsive websites built with React/Next.js for outstanding user experiences, SEO, and speed.",
    },
    {
      id: "ai-ml",
      keywords: ["ai", "machine learning", "chatbot", "prediction", "analytics", "nlp"],
      serviceTitle: "AI Building",
      relevantOptions: "Custom AI Models, Chatbot Development, Predictive Analytics",
      reason: "Our AI Building service provides custom machine learning models, NLP, predictive analytics, and intelligent process automation.",
    },
    {
      id: "it-consultancy",
      keywords: ["strategy", "audit", "security", "consulting", "assessment", "training"],
      serviceTitle: "IT Consultancy",
      relevantOptions: "Digital Transformation Strategy, Technology Stack Assessment, Security Audits",
      reason: "Our IT Consultancy service offers expert guidance on technology strategy, infrastructure assessments, process optimization, and team training.",
    },
  ],

  outOfScopeKeywords: ["hospital", "healthcare", "clinic", "medical", "telemedicine"],
};
