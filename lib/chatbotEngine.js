/**
 * InfoTak Assistant - Rule-based Intent Engine
 * 
 * ARCHITECTURE NOTE FOR FUTURE AI INTEGRATION:
 * To integrate an LLM / AI API (e.g. Gemini API, OpenAI) in the future:
 * 1. Create a server-side route at `app/api/chat/route.js`.
 * 2. Keep API keys securely in server-side environment variables (.env.local).
 * 3. In `processUserMessage()`, check if an AI endpoint is configured; if so, forward
 *    the prompt/messages to `fetch('/api/chat', ...)` and return the streamed or parsed response.
 * 4. Fall back to this deterministic rule engine when the endpoint is unreachable.
 */

import { chatbotKnowledge } from './chatbotKnowledge.js';

// Helper to sanitize text and truncate to 500 characters
export function sanitizeInput(str) {
  if (typeof str !== 'string') return '';
  return str.trim().slice(0, 500);
}

// Helper to format mailto link with prefilled subject and body
export function generateMailtoUrl(summary) {
  const subject = encodeURIComponent("Project Consultation Request - InfoTak Solutions");
  const bodyText = encodeURIComponent(
    `Hello InfoTak Solutions Team,\n\nHere are my project consultation details:\n\n` +
    `Full Name: ${summary.fullName || 'N/A'}\n` +
    `Company Name: ${summary.companyName || 'N/A'}\n` +
    `Email: ${summary.email || 'N/A'}\n` +
    `Phone: ${summary.phone || 'N/A'}\n` +
    `Interested Service: ${summary.service || 'N/A'}\n` +
    `Business Requirements:\n${summary.requirements || 'N/A'}\n\n` +
    `Looking forward to hearing from your team.`
  );
  return `mailto:${chatbotKnowledge.contact.email}?subject=${subject}&body=${bodyText}`;
}

export function processUserMessage(rawInput, state) {
  const text = sanitizeInput(rawInput);
  const lower = text.toLowerCase();
  const currentStep = state?.leadFlow?.step || null;

  // 1. LEAD FLOW STATE MACHINE (Consent -> Full Name -> Company -> Email -> Phone -> Service -> Requirements -> Review)
  if (currentStep) {
    return handleLeadFlowStep(text, lower, state);
  }

  // 2. EXPLICIT QUICK REPLIES / INTENTS
  if (lower === "explore our services" || lower.includes("all services") || lower.includes("what services") || lower.includes("what we offer")) {
    return {
      reply: "We offer six comprehensive technology solutions:\n\n" +
        "1. Hardware Integration (IoT Solutions, Embedded Systems, Real-time Monitoring)\n" +
        "2. AI Building (Machine Learning, NLP, Chatbots, Process Automation)\n" +
        "3. Web Development (React/Next.js, Responsive, SEO Optimized)\n" +
        "4. App Development (iOS & Android, Cross-Platform Solutions)\n" +
        "5. IT Consultancy (Digital Strategy, Technology Audits, Optimization)\n" +
        "6. Software Development (Custom Enterprise Software, CRM & ERP Solutions)",
      actionButtons: [
        { label: "View Services Details", href: "/#services" },
        { label: "Find the Right Business Solution", action: "trigger_solution_finder" },
        { label: "Request a Demo", action: "start_lead_flow_demo" },
      ],
      quickReplies: ["Get a Quote", "Customer Support", "Talk to Our Team"],
      resetFailedAttempts: true,
    };
  }

  if (lower === "find the right business solution" || lower.includes("which solution suits me") || lower.includes("recommend a service")) {
    return {
      reply: "To find the right solution for your business, what is your primary operational focus or project goal?",
      quickReplies: [
        "ERP & Workflow Automation",
        "CRM & Sales Management",
        "Mobile App (iOS/Android)",
        "Website or Web Portal",
        "AI, Chatbot & Prediction",
        "IoT, Sensors & BMS",
        "IT Strategy & Security Audit",
      ],
      resetFailedAttempts: true,
    };
  }

  if (lower === "request a demo" || lower.includes("demo")) {
    return {
      reply: "In our process, Step 2 is 'Get a Demo of Your Structure'—we provide a comprehensive demo showcasing the proposed architecture and design for your solution.\n\nMay we collect your details so our team can follow up?",
      actionButtons: [
        { label: "Yes, Proceed", action: "consent_yes_demo" },
        { label: "No, Thanks", action: "consent_no" },
      ],
      leadFlow: { step: "consent", data: { flowType: "demo" } },
      resetFailedAttempts: true,
    };
  }

  if (lower === "get a quote" || lower.includes("pricing") || lower.includes("quotation") || lower.includes("cost") || lower.includes("price")) {
    return {
      reply: "InfoTak Solutions does not publish fixed prices on the website because each solution is customized around your existing infrastructure, scope, and operational requirements.\n\nMay we collect your details so our team can follow up?",
      actionButtons: [
        { label: "Yes, Provide Details", action: "consent_yes_quote" },
        { label: "No, Connect Directly", action: "consent_no" },
      ],
      leadFlow: { step: "consent", data: { flowType: "quote" } },
      resetFailedAttempts: true,
    };
  }

  if (lower === "customer support" || lower.includes("support") || lower.includes("helpdesk")) {
    return {
      reply: "For customer support, queries, or technical assistance, you can connect directly with our team:",
      actionButtons: [
        { label: `Call: ${chatbotKnowledge.contact.phone}`, href: `tel:${chatbotKnowledge.contact.phoneTel}` },
        { label: `Email: ${chatbotKnowledge.contact.email}`, href: `mailto:${chatbotKnowledge.contact.email}` },
        { label: "Visit Contact Form", href: "/#contact" },
      ],
      quickReplies: ["Explore Our Services", "Talk to Our Team"],
      resetFailedAttempts: true,
    };
  }

  if (lower === "talk to our team" || lower.includes("consultation") || lower.includes("appointment")) {
    return {
      reply: "Our project process starts with Step 1: 'Make an Appointment' to schedule a consultation with our experts to discuss your requirements and goals.\n\nMay we collect your details so our team can follow up?",
      actionButtons: [
        { label: "Yes, Proceed", action: "consent_yes_consult" },
        { label: "No, Contact Directly", action: "consent_no" },
      ],
      leadFlow: { step: "consent", data: { flowType: "consult" } },
      resetFailedAttempts: true,
    };
  }

  // 3. RECOMMENDATION MAP MATCHER
  // Check out of scope first (e.g. healthcare, hospital)
  for (const kw of chatbotKnowledge.outOfScopeKeywords) {
    if (lower.includes(kw)) {
      return {
        reply: "InfoTak Solutions does not offer healthcare or hospital systems as an off-the-shelf product. However, our team builds custom software and hardware integrations based on your specific requirements. " + chatbotKnowledge.fallbackMessage,
        actionButtons: [
          { label: "Contact Us", href: "/#contact" },
          { label: `Call: ${chatbotKnowledge.contact.phone}`, href: `tel:${chatbotKnowledge.contact.phoneTel}` },
          { label: "Talk to Our Team", action: "start_lead_flow_consult" },
        ],
        resetFailedAttempts: true,
      };
    }
  }

  // Check recommendation keywords
  for (const rec of chatbotKnowledge.recommendations) {
    const matched = rec.keywords.some((kw) => {
      // word boundary check or substring
      return lower.includes(kw);
    });
    if (matched) {
      return {
        reply: `${rec.reason}\n\nRecommended Service: ${rec.serviceTitle} (${rec.relevantOptions})`,
        actionButtons: [
          { label: "View Services", href: "/#services" },
          { label: "Contact Us", href: "/#contact" },
          { label: "Request a Demo", action: "start_lead_flow_demo" },
        ],
        resetFailedAttempts: true,
      };
    }
  }

  // 4. COMMON FAQ CHECKS
  // Custom software
  if (lower.includes("custom software") || lower.includes("bespoke") || lower.includes("custom solutions")) {
    return {
      reply: "Yes. InfoTak Solutions builds custom software solutions from the ground up, tailored to your specific business processes and requirements ('Custom Solutions' with scalable architecture built to match your exact specifications and evolve with your business needs).",
      actionButtons: [
        { label: "View Services", href: "/#services" },
        { label: "Get a Quote", action: "start_lead_flow_quote" },
      ],
      resetFailedAttempts: true,
    };
  }

  // Founder / Company
  if (lower.includes("founder") || lower.includes("ceo") || lower.includes("harshini") || lower.includes("who founded") || lower.includes("who is")) {
    return {
      reply: `InfoTak Solutions was founded and is led by Harshini S (Founder & Chief Executive Officer), a technology leader with over 5 years of experience in software development, product innovation, and business strategy.`,
      actionButtons: [
        { label: "Learn About Us", href: "/#about" },
        { label: "Explore Our Services", href: "/#services" },
      ],
      resetFailedAttempts: true,
    };
  }

  // Location / Address
  if (lower.includes("location") || lower.includes("address") || lower.includes("where are you") || lower.includes("office")) {
    return {
      reply: chatbotKnowledge.company.locationNote,
      actionButtons: [
        { label: "Contact Us", href: "/#contact" },
        { label: `Call: ${chatbotKnowledge.contact.phone}`, href: `tel:${chatbotKnowledge.contact.phoneTel}` },
      ],
      resetFailedAttempts: true,
    };
  }

  // Terms / Privacy
  if (lower.includes("terms") || lower.includes("condition")) {
    return {
      reply: "You can read our formal Terms & Conditions on our website, outlining our services scope, intellectual property, payments, and governing law.",
      actionButtons: [
        { label: "Terms & Conditions", href: "/terms-and-conditions" },
      ],
      resetFailedAttempts: true,
    };
  }
  if (lower.includes("privacy") || lower.includes("data protection") || lower.includes("gdpr")) {
    return {
      reply: "InfoTak Solutions is committed to protecting your personal data. You can review our full Privacy Policy on our website.",
      actionButtons: [
        { label: "Privacy Policy", href: "/privacy-policy" },
      ],
      resetFailedAttempts: true,
    };
  }

  // Process / Steps
  if (lower.includes("process") || lower.includes("how it works") || lower.includes("steps")) {
    return {
      reply: "Our streamlined project process consists of 3 steps:\n" +
        "1. Make an Appointment: Schedule a consultation with our experts to discuss project requirements.\n" +
        "2. Get a Demo of Your Structure: Receive a comprehensive demo showcasing proposed architecture.\n" +
        "3. We Proceed with the Project: Regular updates and seamless collaboration throughout development.",
      actionButtons: [
        { label: "Request a Demo", action: "start_lead_flow_demo" },
        { label: "Make an Appointment", action: "start_lead_flow_consult" },
      ],
      resetFailedAttempts: true,
    };
  }

  // Greetings
  if (/^(hi|hello|hey|good morning|good afternoon|good evening|greetings)\b/i.test(lower)) {
    return {
      reply: "Hello! Welcome to InfoTak Solutions. How can we help your business today?",
      quickReplies: chatbotKnowledge.quickReplies,
      resetFailedAttempts: true,
    };
  }

  // Thanks
  if (/^(thanks|thank you|thx|appreciate it)\b/i.test(lower)) {
    return {
      reply: "You're very welcome! Please let us know if there is anything else we can assist you with.",
      quickReplies: ["Explore Our Services", "Talk to Our Team", "Request a Demo"],
      resetFailedAttempts: true,
    };
  }

  // 5. UNKNOWN INPUT HANDLING (track failed attempts)
  const failedCount = (state?.failedAttempts || 0) + 1;
  if (failedCount >= 2) {
    return {
      reply: chatbotKnowledge.fallbackMessage,
      actionButtons: [
        { label: `Call: ${chatbotKnowledge.contact.phone}`, href: `tel:${chatbotKnowledge.contact.phoneTel}` },
        { label: `Email: ${chatbotKnowledge.contact.email}`, href: `mailto:${chatbotKnowledge.contact.email}` },
        { label: "Send a Message", href: "/#contact" },
      ],
      failedAttempts: 0, // reset after fallback
    };
  }

  return {
    reply: "I couldn't quite find that in our knowledge base. Would you like to explore our services, find a business solution, or connect directly with our team?",
    quickReplies: ["Explore Our Services", "Find the Right Business Solution", "Talk to Our Team"],
    failedAttempts: failedCount,
  };
}

// Handler for the multi-step Lead Flow
function handleLeadFlowStep(text, lower, state) {
  const flow = { ...state.leadFlow };
  const step = flow.step;

  // Step: Consent
  if (step === "consent") {
    if (lower === "yes" || lower === "yes, proceed" || lower === "yes, provide details") {
      flow.step = "full_name";
      return {
        reply: "Great! Let's get started. What is your Full Name?",
        leadFlow: flow,
      };
    } else {
      // User declined consent
      return {
        reply: "No problem at all. You can contact us directly whenever you're ready:\n\n" +
          `Phone: ${chatbotKnowledge.contact.phone}\n` +
          `Email: ${chatbotKnowledge.contact.email}`,
        actionButtons: [
          { label: `Call: ${chatbotKnowledge.contact.phone}`, href: `tel:${chatbotKnowledge.contact.phoneTel}` },
          { label: `Email: ${chatbotKnowledge.contact.email}`, href: `mailto:${chatbotKnowledge.contact.email}` },
          { label: "Visit Contact Form", href: "/#contact" },
        ],
        leadFlow: null, // exit lead flow
      };
    }
  }

  // Step: Full Name
  if (step === "full_name") {
    if (text.length < 2) {
      return {
        reply: "Please provide your full name (at least 2 characters):",
        leadFlow: flow,
      };
    }
    flow.data.fullName = text;
    flow.step = "company_name";
    return {
      reply: `Thank you, ${text}. What is your Company Name? (If individual, you may say 'Individual')`,
      leadFlow: flow,
    };
  }

  // Step: Company Name
  if (step === "company_name") {
    if (text.length < 2) {
      return {
        reply: "Please provide your company or organization name:",
        leadFlow: flow,
      };
    }
    flow.data.companyName = text;
    flow.step = "email";
    return {
      reply: "Got it. What is your Email Address?",
      leadFlow: flow,
    };
  }

  // Step: Email Address
  if (step === "email") {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(text)) {
      return {
        reply: "Please enter a valid email address (e.g., name@example.com):",
        leadFlow: flow,
      };
    }
    flow.data.email = text;
    flow.step = "phone";
    return {
      reply: "Thank you. What is your Phone Number (Optional, with country code)? You can type 'Skip' if you prefer.",
      quickReplies: ["Skip"],
      leadFlow: flow,
    };
  }

  // Step: Phone Number
  if (step === "phone") {
    if (lower !== "skip") {
      flow.data.phone = text;
    } else {
      flow.data.phone = "Not provided";
    }
    flow.step = "service";
    return {
      reply: "Which service are you primarily interested in?",
      quickReplies: [
        "Hardware Integration",
        "AI Building",
        "Web Development",
        "App Development",
        "IT Consultancy",
        "Software Development",
      ],
      leadFlow: flow,
    };
  }

  // Step: Interested Service
  if (step === "service") {
    flow.data.service = text;
    flow.step = "requirements";
    return {
      reply: "Please describe your business requirements or project goals briefly:",
      leadFlow: flow,
    };
  }

  // Step: Requirements -> Summary
  if (step === "requirements") {
    flow.data.requirements = text;
    const summary = flow.data;
    const mailtoUrl = generateMailtoUrl(summary);

    const summaryText =
      "Here is a summary of your consultation request:\n\n" +
      `• Name: ${summary.fullName}\n` +
      `• Company: ${summary.companyName}\n` +
      `• Email: ${summary.email}\n` +
      `• Phone: ${summary.phone}\n` +
      `• Service: ${summary.service}\n` +
      `• Requirements: ${summary.requirements}\n\n` +
      "Please send this through our contact form:";

    return {
      reply: summaryText,
      actionButtons: [
        { label: "Send via Contact Form", href: "/#contact" },
        { label: "Send via Email (Pre-filled)", href: mailtoUrl },
        { label: "Copy Summary", action: "copy_summary", copyText: summaryText },
      ],
      leadFlow: null, // completed
      resetFailedAttempts: true,
    };
  }

  return {
    reply: chatbotKnowledge.fallbackMessage,
    leadFlow: null,
  };
}
