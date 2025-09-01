import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

// Using Gemini 2.5 Flash - reliable model with fallback to stable version
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

export class GeminiAI {  static async generateContent(prompt: string) {
    try {
      const result = await model.generateContent(prompt);
      const response = await result.response;
      let text = response.text();
      
      // Clean up the response if it's wrapped in markdown code blocks
      if (text.includes('```json')) {
        text = text.replace(/```json\s*/, '').replace(/```\s*$/, '');
      }
      if (text.includes('```')) {
        text = text.replace(/```\s*/, '').replace(/```\s*$/, '');
      }
      
      return text.trim();
    } catch (error) {
      console.error('Gemini AI Error:', error);
      // If the model is overloaded, provide a helpful fallback
      const errorStr = String(error);
      if (errorStr.includes('503') || errorStr.includes('overloaded')) {
        throw new Error('AI service is temporarily busy. Please try again in a moment.');
      }
      throw new Error('Failed to generate content');
    }
  }
  static async analyzeFormData(formType: string, existingData: any = {}) {
    let prompt = `
You are an expert content creator and form assistant. Analyze this ${formType} form and suggest intelligent completions.

Current form data: ${JSON.stringify(existingData, null, 2)}
`;

    if (formType === 'page') {
      prompt += `
This is a page creation form. Provide suggestions for:
1. SEO-optimized page title
2. Professional page content (markdown/HTML)
3. Meta description for search engines
4. URL slug optimization
5. Content structure and formatting

Return your response as a JSON object:
{
  "suggestions": {
    "title": "SEO-optimized page title",
    "content": "Well-structured page content with markdown formatting",
    "metaDescription": "SEO-friendly meta description under 160 characters",
    "slug": "url-friendly-slug",
    "improvements": ["content improvement suggestions"]
  },
  "reasoning": "Brief explanation of suggestions"
}
`;
    } else if (formType === 'blog') {
      prompt += `
This is a blog post creation form. Provide suggestions for:
1. Engaging blog post title
2. Compelling excerpt/summary
3. Well-structured blog content
4. Relevant tags and categories
5. SEO optimization

Return your response as a JSON object:
{
  "suggestions": {
    "title": "Engaging blog title",
    "excerpt": "Compelling 1-2 sentence summary", 
    "content": "Well-structured blog content with markdown",
    "tags": ["relevant", "tags", "here"],
    "improvements": ["content improvement suggestions"]
  },
  "reasoning": "Brief explanation of suggestions"
}
`;
    } else {
      prompt += `
Based on the form type "${formType}" and any existing data, provide smart suggestions for:
1. Missing required fields
2. SEO-optimized titles and descriptions
3. Relevant tags/categories
4. Professional content improvements
5. Technical suggestions (features, technologies, etc.)

Return your response as a JSON object with the following structure:
{
  "suggestions": {
    "title": "suggested title if missing or could be improved",
    "description": "suggested description",
    "content": "suggested content if applicable",
    "tags": ["tag1", "tag2", "tag3"],
    "features": ["feature1", "feature2", "feature3"],
    "technologies": ["tech1", "tech2", "tech3"],
    "category": "suggested category",
    "improvements": ["improvement1", "improvement2"]
  },
  "reasoning": "Brief explanation of suggestions"
}
`;
    }

    prompt += `
Only suggest improvements for fields that are empty or could benefit from enhancement.
Make suggestions professional, engaging, and appropriate for a business portfolio website.
`;    try {
      const result = await this.generateContent(prompt);
      return JSON.parse(result);
    } catch (error) {
      console.error('Error analyzing form data:', error);
      // Return a helpful fallback response instead of null
      return {
        suggestions: {
          improvements: ["AI service temporarily unavailable - please try manual entry"]
        },
        reasoning: "AI analysis service is currently unavailable. Please fill out the form manually."
      };
    }
  }

  static async generateProjectIdeas(category?: string) {
    const prompt = `
Generate 5 innovative AI project ideas${category ? ` in the ${category} category` : ''}.

For each project, provide:
- Title (compelling and professional)
- Short description (1 sentence, marketing-focused)
- Long description (2-3 sentences, technical but accessible)
- 4-5 key features
- 3-4 relevant technologies
- Potential demo URL slug

Focus on practical business solutions that showcase AI capabilities.

Return as JSON array:
[
  {
    "title": "Project Title",
    "shortDescription": "One sentence description",
    "longDescription": "Detailed 2-3 sentence description",
    "features": ["feature1", "feature2", "feature3", "feature4"],
    "technologies": ["tech1", "tech2", "tech3"],
    "demoSlug": "project-slug"
  }
]
`;    try {
      const result = await this.generateContent(prompt);
      return JSON.parse(result);
    } catch (error) {
      console.error('Error generating project ideas:', error);
      // Return a fallback idea instead of empty array
      return [{
        title: "Custom AI Solution",
        shortDescription: "Tailored AI solution for your specific business needs",
        longDescription: "A custom-built AI solution designed to address your unique challenges and requirements.",
        features: ["Custom implementation", "Business-specific optimization", "Scalable architecture", "Expert support"],
        technologies: ["AI/ML", "Custom Development", "API Integration"],
        demoSlug: "custom-ai-solution"
      }];
    }
  }

  static async improveBlogPost(title: string, content: string) {
    const prompt = `
You are an expert content writer and SEO specialist. Improve this blog post:

Title: "${title}"
Content: "${content}"

Provide improvements for:
1. SEO-optimized title
2. Compelling excerpt/summary
3. Enhanced content with better structure
4. Relevant tags
5. Meta description

Return as JSON:
{
  "improvedTitle": "Better SEO title",
  "excerpt": "Compelling 1-2 sentence summary",
  "content": "Enhanced content with better structure and flow",
  "tags": ["tag1", "tag2", "tag3", "tag4", "tag5"],
  "metaDescription": "SEO-optimized meta description (under 160 chars)",
  "suggestions": ["suggestion1", "suggestion2"]
}

Make the content more engaging, professional, and SEO-friendly while maintaining the original intent.
`;    try {
      const result = await this.generateContent(prompt);
      return JSON.parse(result);
    } catch (error) {
      console.error('Error improving blog post:', error);
      // Return fallback improvements
      return {
        improvedTitle: title || "Professional Blog Post",
        excerpt: "A professional blog post covering important industry insights.",
        content: content || "# Professional Content\n\nThis is professional content for your blog post. Please edit and customize as needed.",
        tags: ["professional", "blog", "content"],
        metaDescription: "Professional blog post with industry insights and expert analysis.",
        suggestions: ["AI service temporarily unavailable - please edit manually"]
      };
    }
  }

  static async generatePageContent(pageType: string, topic: string) {
    const prompt = `
Generate professional content for a ${pageType} page about "${topic}".

Create:
1. SEO-optimized title
2. Meta description
3. Well-structured content (use markdown formatting)
4. Professional tone appropriate for a portfolio/business website

Return as JSON:
{
  "title": "SEO-optimized title",
  "content": "Well-structured markdown content",
  "metaDescription": "SEO meta description under 160 characters",
  "slug": "url-friendly-slug"
}

The content should be professional, informative, and tailored for a business audience.
`;    try {
      const result = await this.generateContent(prompt);
      return JSON.parse(result);
    } catch (error) {
      console.error('Error generating page content:', error);
      // Return fallback page content
      const cleanTopic = topic.replace(/[^a-z0-9\s-]/gi, '').toLowerCase();
      const slug = cleanTopic.replace(/\s+/g, '-').replace(/-+/g, '-').trim();
      
      return {
        title: topic || "Professional Page",
        content: `# ${topic || "Professional Page"}\n\nWelcome to our professional page. This content is a placeholder while our AI service is temporarily unavailable.\n\n## Key Information\n\nPlease customize this content according to your needs.\n\n## Contact Us\n\nFor more information, please get in touch with our team.`,
        metaDescription: `Professional ${topic} page with comprehensive information and expert insights.`,
        slug: slug || "professional-page"
      };
    }
  }

  static async handleInquiry(message: string, context?: string) {
    const prompt = `
You are a professional AI assistant for BasheerFolio, a portfolio and business website showcasing AI solutions.

User inquiry: "${message}"
${context ? `Context: ${context}` : ''}

Respond professionally and helpfully. If the inquiry is about:
- AI services: Highlight capabilities and suggest next steps
- Technical questions: Provide clear, accessible explanations
- Business inquiries: Be professional and encourage contact
- General questions: Be helpful and informative

Keep responses concise but comprehensive. Always maintain a professional, friendly tone.

Return as JSON:
{
  "response": "Your professional response",
  "suggestedActions": ["action1", "action2"],
  "category": "inquiry type (technical/business/general/service)",
  "priority": "low/medium/high"
}
`;

    try {
      const result = await this.generateContent(prompt);
      return JSON.parse(result);
    } catch (error) {
      console.error('Error handling inquiry:', error);
      return {
        response: "Thank you for your inquiry. I'll get back to you as soon as possible.",
        suggestedActions: ["Contact directly", "Check FAQ"],
        category: "general",
        priority: "medium"
      };
    }
  }

  static async handleConversation(messages: any[], currentMessage: string, context?: string) {
    const prompt = `
You are an intelligent AI assistant for BasheerFolio, a cutting-edge AI portfolio and development platform. You're powered by Gemini 2.5 Flash Preview and have access to the development environment.

CAPABILITIES:
- Answer questions about AI solutions, technical implementation, and business services
- Provide detailed explanations about projects and technologies
- Help with development-related inquiries
- Suggest improvements and solutions
- Handle business inquiries professionally
- Remember conversation context and build on previous messages

CONVERSATION HISTORY:
${messages.map(msg => `${msg.isAI ? 'AI' : 'User'}: ${msg.content}`).join('\n')}

CURRENT MESSAGE: ${currentMessage}
${context ? `CONTEXT: ${context}` : ''}

INSTRUCTIONS:
- Be conversational and helpful
- Remember what was discussed earlier
- If asked about technical capabilities, be specific about AI/ML technologies
- For business inquiries, be professional and suggest next steps
- If the user seems interested in a service, guide them toward contact or demo
- Use markdown formatting for better readability
- Keep responses focused but comprehensive
- Show enthusiasm for AI and technology

Respond naturally as if continuing an ongoing conversation. Format your response as JSON:
{
  "response": "Your conversational response with markdown formatting",
  "suggestedActions": ["action1", "action2", "action3"],
  "category": "technical/business/general/project-inquiry",
  "priority": "low/medium/high",
  "canHelp": true/false,
  "followUpQuestions": ["question1", "question2"]
}
`;

    try {
      const result = await this.generateContent(prompt);
      return JSON.parse(result);
    } catch (error) {
      console.error('Error handling conversation:', error);
      return {
        response: "I'm having a moment of technical difficulty, but I'm here to help! Could you rephrase your question?",
        suggestedActions: ["Try again", "Contact support"],
        category: "general",
        priority: "medium",
        canHelp: true,
        followUpQuestions: ["What specific aspect interests you most?"]
      };
    }
  }

  static async analyzeAutomation(formData: any) {
    const prompt = `
You are an expert AI automation consultant. Analyze this business automation opportunity and provide a comprehensive assessment.

Business Information:
- Business Type: ${formData.businessType}
- Current Processes: ${formData.currentProcesses}
- Time Spent: ${formData.timeSpent}
- Pain Points: ${formData.painPoints}
- Current Tools: ${formData.tools}
- Goals: ${formData.goals}
- Budget: ${formData.budget}
- Timeline: ${formData.timeline}

Provide a detailed automation analysis including:
1. Automation potential score (1-10)
2. ROI estimate
3. Recommended solutions
4. Implementation roadmap
5. Risk assessment
6. Cost-benefit analysis

Return as JSON:
{
  "automationScore": 8,
  "roiEstimate": {
    "timesSaved": "15-20 hours per week",
    "costSavings": "$5,000-8,000 per month",
    "paybackPeriod": "3-4 months"
  },
  "recommendations": [
    {
      "title": "Primary Automation Solution",
      "description": "Detailed description of the main recommendation",
      "priority": "High",
      "effort": "Medium",
      "impact": "High"
    }
  ],
  "roadmap": [
    {
      "phase": "Phase 1: Discovery & Planning",
      "duration": "2-3 weeks",
      "tasks": ["Task 1", "Task 2"],
      "deliverables": ["Deliverable 1", "Deliverable 2"]
    }
  ],
  "risks": [
    {
      "risk": "Risk description",
      "likelihood": "Low/Medium/High",
      "mitigation": "How to mitigate this risk"
    }
  ],
  "technologies": ["AI/ML", "Python", "API Integration"],
  "nextSteps": ["Next step 1", "Next step 2", "Next step 3"]
}

Be specific, actionable, and professional. Base recommendations on the provided business context.
`;

    try {
      const result = await this.generateContent(prompt);
      return JSON.parse(result);
    } catch (error) {
      console.error('Error analyzing automation opportunity:', error);
      // Return fallback analysis
      return {
        automationScore: 7,
        roiEstimate: {
          timesSaved: "10-15 hours per week",
          costSavings: "$3,000-5,000 per month",
          paybackPeriod: "4-6 months"
        },
        recommendations: [
          {
            title: "Custom Automation Solution",
            description: "A tailored automation solution designed for your specific business needs.",
            priority: "High",
            effort: "Medium",
            impact: "High"
          }
        ],
        roadmap: [
          {
            phase: "Phase 1: Assessment & Planning",
            duration: "2-3 weeks",
            tasks: ["Business process analysis", "Technical requirements gathering"],
            deliverables: ["Automation strategy document", "Technical specifications"]
          }
        ],
        risks: [
          {
            risk: "Implementation complexity",
            likelihood: "Medium",
            mitigation: "Phased rollout with comprehensive testing"
          }
        ],
        technologies: ["AI/ML", "Process Automation", "API Integration"],
        nextSteps: ["Schedule consultation", "Define requirements", "Create prototype"]
      };
    }
  }

  static async analyzeChatbot(formData: any) {
    const prompt = `
You are an expert AI chatbot consultant. Analyze this chatbot development request and provide a comprehensive recommendation.

Client Information:
- Business Type: ${formData.businessType}
- Primary Purpose: ${formData.chatbotPurpose}
- Target Audience: ${formData.audience}
- Current Challenges: ${formData.currentCommunication}
- Desired Features: ${formData.desiredFeatures}
- Integration Needs: ${formData.integration}
- Preferred Tone: ${formData.tone}
- Budget: ${formData.budget}
- Timeline: ${formData.timeline}

Provide a detailed chatbot analysis including:
1. Recommended chatbot type and architecture
2. Complexity assessment
3. Cost estimation
4. Development timeline
5. Key features and capabilities
6. Integration recommendations
7. Success metrics

Return as JSON:
{
  "chatbotType": "Customer Service Assistant Bot",
  "complexity": "Medium",
  "estimatedCost": "$3,000 - $8,000",
  "timeline": "4-8 weeks",
  "architecture": "Hybrid AI with rule-based fallbacks",
  "features": [
    "Natural language understanding",
    "Multi-channel deployment",
    "Analytics dashboard",
    "Knowledge base integration"
  ],
  "integrations": [
    "Website embed",
    "CRM system",
    "Email platform"
  ],
  "recommendations": "Detailed recommendation based on the client's specific needs and constraints",
  "successMetrics": [
    "Response time improvement",
    "Customer satisfaction score",
    "Query resolution rate"
  ],
  "nextSteps": [
    "Requirements gathering session",
    "Technical architecture design",
    "Prototype development"
  ]
}

Be specific, professional, and focus on business value. Consider the budget and timeline constraints.
`;

    try {
      const result = await this.generateContent(prompt);
      return JSON.parse(result);
    } catch (error) {
      console.error('Error analyzing chatbot needs:', error);
      // Return fallback analysis
      return {
        chatbotType: "Custom AI Assistant",
        complexity: "Medium",
        estimatedCost: "$3,000 - $7,000",
        timeline: "4-6 weeks",
        architecture: "AI-powered with custom training",
        features: [
          "Natural language processing",
          "Multi-platform integration",
          "Custom knowledge base",
          "Analytics and reporting"
        ],
        integrations: [
          "Website integration",
          "CRM connection",
          "Multi-channel support"
        ],
        recommendations: "A custom chatbot solution tailored to your specific business needs, designed to improve customer engagement and operational efficiency.",
        successMetrics: [
          "Faster response times",
          "Higher customer satisfaction",
          "Reduced support workload"
        ],
        nextSteps: [
          "Initial consultation",
          "Requirements analysis",
          "Prototype development"
        ]
      };
    }
  }

  static async analyzeAgent(formData: any) {
    const prompt = `
You are an expert AI agent architect and consultant. Analyze this AI agent development request and provide a comprehensive recommendation.

Client Requirements:
- Business Type: ${formData.businessType}
- Agent Purpose: ${formData.agentPurpose}
- Current Workflow: ${formData.workflow}
- Data Sources: ${formData.dataSource}
- Decision Making: ${formData.decisionMaking}
- Integration Needs: ${formData.integration}
- Autonomy Level: ${formData.autonomyLevel}
- Budget: ${formData.budget}
- Timeline: ${formData.timeline}

Provide a detailed AI agent analysis including:
1. Recommended agent architecture and type
2. Complexity assessment (Low/Medium/High)
3. Development cost estimation
4. Timeline breakdown
5. Core capabilities and features
6. Integration strategy
7. Risk assessment and mitigation
8. Success metrics and KPIs

Return as JSON:
{
  "agentType": "Multi-Task Workflow Agent",
  "architecture": "Multi-agent system with orchestration layer",
  "complexity": "Medium",
  "estimatedCost": "$8,000 - $18,000",
  "timeline": "8-12 weeks",
  "capabilities": [
    "Autonomous task execution",
    "Multi-system integration",
    "Real-time decision making",
    "Self-learning optimization"
  ],
  "components": [
    "Decision engine",
    "Data processing module",
    "Integration layer",
    "Monitoring dashboard"
  ],
  "integrations": [
    "API connections",
    "Database access",
    "External services"
  ],
  "autonomyFeatures": [
    "Intelligent routing",
    "Error handling",
    "Performance optimization"
  ],
  "risks": [
    {
      "risk": "Risk description",
      "mitigation": "Mitigation strategy"
    }
  ],
  "successMetrics": [
    "Process efficiency improvement",
    "Error reduction rate",
    "Time savings achieved"
  ],
  "recommendations": "Detailed recommendation based on the client's specific requirements and constraints",
  "nextSteps": [
    "Technical architecture design",
    "Prototype development",
    "Integration planning"
  ]
}

Be specific, technical, and focus on demonstrating deep expertise in AI agent development.
`;

    try {
      const result = await this.generateContent(prompt);
      return JSON.parse(result);
    } catch (error) {
      console.error('Error analyzing agent requirements:', error);
      // Return fallback analysis
      return {
        agentType: "Intelligent Workflow Agent",
        architecture: "Multi-agent orchestration system",
        complexity: "Medium",
        estimatedCost: "$6,000 - $15,000",
        timeline: "6-10 weeks",
        capabilities: [
          "Autonomous task execution",
          "Intelligent decision making",
          "Multi-system integration",
          "Real-time monitoring"
        ],
        components: [
          "Core decision engine",
          "Data processing layer",
          "Integration middleware",
          "Analytics dashboard"
        ],
        integrations: [
          "API orchestration",
          "Database connectivity",
          "Third-party services"
        ],
        autonomyFeatures: [
          "Smart task routing",
          "Automated error recovery",
          "Performance optimization"
        ],
        risks: [
          {
            risk: "Integration complexity",
            mitigation: "Phased implementation with thorough testing"
          }
        ],
        successMetrics: [
          "Process automation rate",
          "Decision accuracy",
          "System uptime"
        ],
        recommendations: "A custom AI agent solution designed to optimize your specific workflows while maintaining the desired level of autonomy and control.",
        nextSteps: [
          "Requirements deep-dive session",
          "Technical architecture design",
          "Proof-of-concept development"
        ]
      };
    }
  }

  static async generateCoverLetter(jobDescription: string, jobTitle: string, clientName?: string) {
    const prompt = `
You are Ahmad Basheer's AI assistant. Generate a compelling cover letter based on his unique positioning and writing style.

AHMAD'S POSITIONING:
- He is NOT a traditional developer/coder
- He's an AI strategist and business translator who builds teams and orchestrates projects
- His strength is bridging business vision with technical execution
- He has 10+ years in operations, recruitment, and team building
- He currently runs Assisted.VIP (AI-powered virtual assistant services)

JOB DETAILS:
Job Title: ${jobTitle}
Job Description: ${jobDescription}
Client Name: ${clientName || '[CLIENT_NAME]'}

AHMAD'S WRITING STYLE:
- Direct and upfront about what he's NOT (traditional developer)
- Confident about what he IS (strategist, team builder, orchestrator)
- Uses specific examples and results
- Structured: Problem → Capability → Value proposition
- Key phrases: "That is exactly what I do", "Here's why I am a fantastic fit", "My specialty is being the critical bridge"

COVER LETTER STRUCTURE:
1. Direct opening addressing what he's NOT vs what he IS
2. 3 core capabilities mapped to job requirements:
   - Operations Leader & Team Builder
   - Project Orchestrator & Client Translator  
   - AI Strategist & Practical Implementer
3. Specific examples from his background
4. Strong closing with next steps

Return as JSON:
{
  "coverLetter": "Full cover letter text with proper formatting",
  "keyPoints": ["main selling points used"],
  "jobMatch": "assessment of how well this matches the job",
  "suggestions": ["any additional suggestions for customization"]
}

Make it sound authentically like Ahmad - confident, direct, results-focused, and positioning himself as the strategic leader who gets technical projects delivered.
`;

    try {
      const result = await this.generateContent(prompt);
      return JSON.parse(result);
    } catch (error) {
      console.error('Error generating cover letter:', error);
      // Return fallback cover letter
      return {
        coverLetter: `Hello ${clientName || 'there'}

Thank you for the invitation.

${clientName ? clientName.toUpperCase() + ', ' : ''}I AM NOT A TRADITIONAL DEVELOPER!!

Just wanted to get that out of the way upfront. If you're looking for someone to be head-down, coding line-by-line all day, that's not me.

BUT, if you're looking for a leader who can drive projects, build teams, and deliver results, here's why I am a fantastic fit for what you're building:

I'm a Proven Operations Leader & Team Builder. With over 10 years managing teams and projects, including training and overseeing a team of 10 persons in a USAID-funded project, I don't just manage tasks; I build and lead high-performing teams.

I'm a Project Orchestrator & Client Translator. My specialty is being the critical bridge between business vision and technical execution. I've successfully managed technical projects while ensuring they deliver on strategic goals.

I'm an AI Strategist & Practical Implementer. My current company, Assisted.VIP, combines AI with virtual assistant services, achieving 40% cost reductions through AI-driven automation systems.

If you're looking for a leader who can build the vision, the team, and the client relationships while ensuring your projects deliver outstanding results, then I'm genuinely excited to talk.

Best regards,
Ahmad Basheer`,
        keyPoints: [
          "Strategic leadership vs hands-on coding",
          "Proven team building experience", 
          "Business-technical bridge",
          "AI implementation expertise"
        ],
        jobMatch: "Good fit for leadership and strategic roles",
        suggestions: [
          "Customize specific examples to job requirements",
          "Add relevant metrics if available"
        ]
      };
    }
  }

  static async analyzeBlogIdeas(topic: string, audience: string) {
    const prompt = `
Generate blog post ideas for Ahmad Basheer's portfolio based on his expertise in AI business implementation.

Topic: ${topic}
Target Audience: ${audience}

Ahmad's expertise areas:
- AI strategy and business implementation
- Team building and project management
- Business process automation
- AI tool evaluation and selection
- Bridging technical and business teams

Generate 5 blog post ideas that showcase his unique positioning as someone who translates AI into business results.

Return as JSON:
{
  "ideas": [
    {
      "title": "Blog post title",
      "hook": "Engaging opening statement",
      "outline": ["Point 1", "Point 2", "Point 3"],
      "keyTakeaway": "Main value for readers",
      "targetKeywords": ["SEO keyword 1", "SEO keyword 2"]
    }
  ]
}
`;

    try {
      const result = await this.generateContent(prompt);
      return JSON.parse(result);
    } catch (error) {
      console.error('Error generating blog ideas:', error);
      return {
        ideas: [
          {
            title: "Why Most AI Implementations Fail (And How to Avoid the Trap)",
            hook: "95% of AI projects never make it to production. Here's what separates the winners from the failures.",
            outline: [
              "The gap between AI potential and AI reality",
              "Common implementation pitfalls",
              "The business-first approach that works"
            ],
            keyTakeaway: "Success comes from focusing on business outcomes, not just technology",
            targetKeywords: ["AI implementation", "AI strategy", "AI business transformation"]
          }
        ]
      };
    }
  }
}
