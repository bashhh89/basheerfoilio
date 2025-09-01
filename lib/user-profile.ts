// User profile data for AI assistance
export const userProfile = {
  name: "Ahmad Basheer",
  location: "Amman, Jordan",
  title: "Fluent in Both AI & Business | Turning Complex AI into Results",
  hourlyRate: "$40.00/hr",
  totalEarnings: "$9K+",
  totalJobs: 21,
  totalHours: 651,
  upworkProfile: "Rising Talent",
  
  summary: `Many businesses recognize AI's potential but face challenges turning that potential into reality. Effectively implementing AI is now vital for growth. Navigating how to do this successfully can be the real difference-maker. I specialize in translating complex AI capabilities into practical, profitable solutions specifically tailored for your business reality.

My fluency comes from two distinct worlds: deep, constant immersion in current AI developments and insights from 10 years understanding intricate B2B processes and identifying operational challenges. This unique perspective means I don't just understand the technology; I understand how to make it work profitably within a real business context.`,

  keyStrengths: [
    "AI Strategy & Business Translation",
    "Team Building & Recruitment Leadership",
    "Project Orchestration & Client Management",
    "AI Implementation & Platform Integration",
    "Business Process Automation",
    "10+ years B2B operations experience"
  ],

  positioningStatement: "I AM NOT A TRADITIONAL DEVELOPER!! Just wanted to get that out of the way upfront. If you're looking for someone to be head-down, coding line-by-line all day, that's not me. BUT, if you're looking for a leader to drive your projects, manage your team, and own the results, here's why I am a fantastic fit...",

  coreCapabilities: [
    {
      title: "Proven Operations Leader & Team Builder",
      description: "As an Operations Director, I was responsible for growing and managing teams. In a USAID-funded project, I directly trained and oversaw a team of 10 persons. I don't just manage tasks; I build and lead high-performing teams."
    },
    {
      title: "Project Orchestrator & Client Translator",
      description: "My specialty is being the critical bridge between business vision and technical teams. I've operationally managed remote software development while ensuring projects deliver on strategic goals."
    },
    {
      title: "Systems Architect & Practical AI Implementer",
      description: "My current company, Assisted.VIP, was built to combine the power of AI with the personal touch of a virtual assistant. I'm actively leading a business that implements AI for practical, real-world efficiency."
    }
  ],

  workHistory: [
    {
      title: "Director | ASSISTED VIP",
      period: "January 2022 - Present",
      highlights: [
        "Pioneered AI-powered virtual assistant services",
        "Developed and implemented AI-driven automation systems, achieving a 40% cost reduction",
        "Created scalable AI solutions for recruitment and process optimization",
        "Led the integration of multiple AI platforms for enhanced service delivery"
      ]
    },
    {
      title: "Recruitment Consultant | Visage.Jobs",
      period: "January 2017 - Present",
      highlights: [
        "Specialized in headhunting and identifying skilled candidates for business positions",
        "Conducted screenings, background checks, and sourced candidates for specialized roles",
        "Forged partnerships with clients, understanding their goals and hiring needs"
      ]
    },
    {
      title: "Founder | Findinterview.com",
      period: "January 2015 - Present",
      highlights: [
        "Built and scaled recruitment platform",
        "Developed innovative interview and candidate matching processes"
      ]
    }
  ],

  skills: [
    "Artificial Intelligence",
    "AI Consulting",
    "AI Implementation", 
    "LLM Prompt Engineering",
    "Project Workflows",
    "AI Chatbot",
    "AI Development",
    "AI Platform",
    "AI Agent Development",
    "AI Content Creation",
    "AI Model Integration",
    "Business Process Automation",
    "Business Analysis",
    "Automation",
    "AI Code Generator"
  ],

  languages: [
    { language: "English", level: "Native or Bilingual" },
    { language: "Arabic", level: "Native or Bilingual" }
  ],

  education: [
    {
      degree: "Bachelor of Business Administration (BBA)",
      institution: "Alson",
      period: "2010-2014"
    }
  ],

  coverLetterExamples: [
    {
      context: "Tech Lead position",
      opening: "NAYAN, I AM NOT A TRADITIONAL TECH LEAD!! Just wanted to get that out of the way upfront. If you're looking for someone to be head-down, coding line-by-line all day, that's not me. BUT, if you're looking for a leader to drive your projects, manage your team, and own the results, here's why I am a fantastic fit for what you're building:",
      structure: "direct_positioning"
    },
    {
      context: "AI Expert/Programmer",
      opening: "JOSH, I AM NOT A DEVELOPER!! Just wanted to get that out of the way right upfront. If you're looking for someone to be head-down, coding line-by-line all day, that's not me. BUT, here's what I AM and why I'm likely a fantastic fit for what you're building:",
      structure: "capability_focused"
    }
  ],

  writingStyle: {
    tone: "Direct, confident, and results-oriented",
    approach: "Upfront about limitations, strong on capabilities",
    structure: "Problem acknowledgment → Capability demonstration → Value proposition",
    keyPhrases: [
      "That is exactly what I do",
      "Here's why I am a fantastic fit",
      "My specialty is being the critical bridge",
      "I don't just manage tasks; I build and lead",
      "That's my sweet spot"
    ]
  }
};

export const coverLetterTemplates = {
  techLead: {
    opening: "[CLIENT_NAME], I AM NOT A TRADITIONAL TECH LEAD!! Just wanted to get that out of the way upfront. If you're looking for someone to be head-down, coding line-by-line all day, that's not me. BUT, if you're looking for a leader to drive your projects, manage your team, and own the results, here's why I am a fantastic fit for what you're building:",
    capabilities: [
      "Proven Operations Leader & Team Builder",
      "Project Orchestrator & Client Translator", 
      "Systems Architect & Practical AI Implementer"
    ],
    closing: "If you're looking for a leader who can build the vision, the team, and the client relationships while ensuring your technical projects are an outstanding success, then I am genuinely excited to talk."
  },
  aiExpert: {
    opening: "[CLIENT_NAME], I AM NOT A DEVELOPER!! Just wanted to get that out of the way right upfront. If you're looking for someone to be head-down, coding line-by-line all day, that's not me. BUT, here's what I AM and why I'm likely a fantastic fit for what you're building:",
    capabilities: [
      "AI Strategist & Business Translator",
      "Team Builder & Recruiter (with the receipts!)",
      "AI Implementer & Project Orchestrator"
    ],
    closing: "If you're looking for a technical leader who can build the vision, the team, and the client relationships, and ensure the AI solutions actually get delivered effectively, then I'm genuinely excited to talk."
  },
  consultant: {
    opening: "Thank you for the invitation, [CLIENT_NAME]. I specialize in translating complex AI capabilities into practical, profitable solutions specifically tailored for your business reality.",
    capabilities: [
      "Strategic AI Implementation",
      "Business Process Optimization",
      "Team Leadership & Development"
    ],
    closing: "Ready to discuss how this approach applies to your specific project? Let's talk details and make it happen."
  }
};
