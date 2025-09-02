export class AnythingLLMClient {
  private baseUrl: string;
  private apiKey: string;

  constructor(
    config?: { baseUrl?: string; apiKey?: string }
  ) {
    this.baseUrl = config?.baseUrl || process.env.ANYTHINGLLM_URL || 'https://ahmad-gado.w5oak9.easypanel.host';
    this.apiKey = config?.apiKey || process.env.ANYTHINGLLM_API_KEY || 'SVS633F-3ZVMPRV-QVV0YGN-ZCKB6GQ';

    // Log the configuration for debugging (only in dev)
    if (process.env.NODE_ENV === 'development') {
      console.log('🔧 AnythingLLM Client Config:', {
        baseUrl: this.baseUrl,
        hasApiKey: !!this.apiKey
      });
    }
  }

  // Authentication & User Management
  async checkAuth() {
    const url = `${this.baseUrl}/api/v1/auth`;
    
    const response = await fetch(url, {
      headers: {
        'Authorization': `Bearer ${this.apiKey}`
      }
    });
    
    // Check if the response is HTML (error page) instead of JSON
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('text/html')) {
      const text = await response.text();
      throw new Error(`Received HTML response instead of JSON. Status: ${response.status}. Response: ${text.substring(0, 200)}...`);
    }
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status} - ${response.statusText}`);
    }
    
    return response.json();
  }

  async getUsers() {
    const url = `${this.baseUrl}/api/v1/users`;
    
    const response = await fetch(url, {
      headers: {
        'Authorization': `Bearer ${this.apiKey}`
      }
    });
    
    // Check if the response is HTML (error page) instead of JSON
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('text/html')) {
      const text = await response.text();
      throw new Error(`Received HTML response instead of JSON. Status: ${response.status}. Response: ${text.substring(0, 200)}...`);
    }
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status} - ${response.statusText}`);
    }
    
    return response.json();
  }

  async createUser(username: string, password: string, role: string = 'default') {
    const url = `${this.baseUrl}/api/v1/users/new`;
    
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ username, password, role })
    });
    
    // Check if the response is HTML (error page) instead of JSON
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('text/html')) {
      const text = await response.text();
      throw new Error(`Received HTML response instead of JSON. Status: ${response.status}. Response: ${text.substring(0, 200)}...`);
    }
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status} - ${response.statusText}`);
    }
    
    return response.json();
  }

  async deleteUser(userId: string) {
    const url = `${this.baseUrl}/api/v1/users/${userId}`;
    
    const response = await fetch(url, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${this.apiKey}`
      }
    });
    
    // Check if the response is HTML (error page) instead of JSON
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('text/html')) {
      const text = await response.text();
      throw new Error(`Received HTML response instead of JSON. Status: ${response.status}. Response: ${text.substring(0, 200)}...`);
    }
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status} - ${response.statusText}`);
    }
    
    return response.json();
  }

  async checkMultiUserMode() {
    const url = `${this.baseUrl}/api/v1/admin/is-multi-user-mode`;
    
    const response = await fetch(url, {
      headers: {
        'Authorization': `Bearer ${this.apiKey}`
      }
    });
    
    // Check if the response is HTML (error page) instead of JSON
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('text/html')) {
      const text = await response.text();
      throw new Error(`Received HTML response instead of JSON. Status: ${response.status}. Response: ${text.substring(0, 200)}...`);
    }
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status} - ${response.statusText}`);
    }
    
    return response.json();
  }

  // Workspace Management
  async chatWithWorkspace(workspaceSlug: string, message: string) {
    const url = `${this.baseUrl}/api/v1/workspace/${workspaceSlug}/chat`;
    
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ 
        message, 
        mode: 'chat',
        stream: false
      })
    });
    
    // Check if the response is HTML (error page) instead of JSON
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('text/html')) {
      const text = await response.text();
      throw new Error(`Received HTML response instead of JSON. Status: ${response.status}. Response: ${text.substring(0, 200)}...`);
    }
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status} - ${response.statusText}`);
    }
    
    return response.json();
  }

  async getWorkspaces() {
    const response = await fetch(`${this.baseUrl}/api/v1/workspaces`, {
      headers: {
        'Authorization': `Bearer ${this.apiKey}`
      }
    });
    
    // Check if the response is HTML (error page) instead of JSON
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('text/html')) {
      const text = await response.text();
      throw new Error(`Received HTML response instead of JSON. Status: ${response.status}. Response: ${text.substring(0, 200)}...`);
    }
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status} - ${response.statusText}`);
    }
    
    return response.json();
  }

  async uploadDocument(workspaceSlug: string, file: File) {
    const formData = new FormData();
    formData.append('file', file);
    
    const response = await fetch(`${this.baseUrl}/api/v1/workspace/${workspaceSlug}/document`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.apiKey}`
      },
      body: formData
    });
    
    // Check if the response is HTML (error page) instead of JSON
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('text/html')) {
      const text = await response.text();
      throw new Error(`Received HTML response instead of JSON. Status: ${response.status}. Response: ${text.substring(0, 200)}...`);
    }
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status} - ${response.statusText}`);
    }
    
    return response.json();
  }

  // AI Services
  async analyzeFormData(formType: string, formData: any): Promise<any> {
    const response = await fetch(`${this.baseUrl}/api/v1/openai/chat/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: `You are an AI assistant that analyzes ${formType} forms. Provide smart suggestions for improvement.`
          },
          {
            role: "user",
            content: `Please analyze this ${formType} form and provide suggestions:\n\n${JSON.stringify(formData, null, 2)}`
          }
        ]
      })
    });

    const result = await response.json();
    if (result.choices && result.choices[0]) {
      return {
        suggestions: result.choices[0].message.content,
        reasoning: "AI analysis completed"
      };
    }
    throw new Error('Failed to analyze form');
  }

  async generateProjectIdeas(category: string): Promise<any> {
    const response = await fetch(`${this.baseUrl}/api/v1/openai/chat/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: "You are an AI assistant that generates creative project ideas. Provide detailed project suggestions."
          },
          {
            role: "user",
            content: `Generate 3 innovative project ideas for ${category} category. For each idea, provide title, short description, long description, features, technologies, and demo slug.`
          }
        ]
      })
    });

    const result = await response.json();
    if (result.choices && result.choices[0]) {
      const content = result.choices[0].message.content;
      const ideas = content.split('\n\n').map((idea: string, index: number) => ({
        title: `Project Idea ${index + 1}`,
        shortDescription: idea.substring(0, 100) + '...',
        longDescription: idea,
        features: ['Feature 1', 'Feature 2', 'Feature 3'],
        technologies: ['React', 'Node.js', 'TypeScript'],
        demoSlug: `demo-${index + 1}`
      }));
      return ideas;
    }
    throw new Error('Failed to generate project ideas');
  }

  async improveBlogPost(title: string, content: string): Promise<any> {
    const response = await fetch(`${this.baseUrl}/api/v1/openai/chat/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: "You are an AI assistant that improves blog posts. Enhance the content, improve readability, and add value."
          },
          {
            role: "user",
            content: `Please improve this blog post titled "${title}":\n\n${content}`
          }
        ]
      })
    });

    const result = await response.json();
    if (result.choices && result.choices[0]) {
      return {
        improvedTitle: title,
        excerpt: result.choices[0].message.content.substring(0, 150) + '...',
        content: result.choices[0].message.content,
        tags: ['blog', 'improved', 'ai'],
        metaDescription: result.choices[0].message.content.substring(0, 160)
      };
    }
    throw new Error('Failed to improve blog post');
  }

  async generatePageContent(pageType: string, topic: string): Promise<any> {
    const response = await fetch(`${this.baseUrl}/api/v1/openai/chat/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: "You are an AI assistant that generates professional page content."
          },
          {
            role: "user",
            content: `Generate content for a ${pageType} about ${topic}. Include title, main content, and meta description.`
          }
        ]
      })
    });

    const result = await response.json();
    if (result.choices && result.choices[0]) {
      const content = result.choices[0].message.content;
      return {
        title: topic,
        content: content,
        metaDescription: content.substring(0, 160),
        slug: topic.toLowerCase().replace(/\s+/g, '-')
      };
    }
    throw new Error('Failed to generate page content');
  }

  async handleInquiry(message: string, context?: any): Promise<any> {
    const response = await fetch(`${this.baseUrl}/api/v1/openai/chat/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: "You are a helpful AI assistant. Provide thoughtful and accurate responses."
          },
          {
            role: "user",
            content: message
          }
        ]
      })
    });

    const result = await response.json();
    if (result.choices && result.choices[0]) {
      return result.choices[0].message.content;
    }
    throw new Error('Failed to handle inquiry');
  }

  async handleConversation(messages: any[], currentMessage: string, context?: any): Promise<any> {
    const response = await fetch(`${this.baseUrl}/api/v1/openai/chat/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: "You are a conversational AI assistant. Maintain context and provide helpful responses."
          },
          ...messages,
          {
            role: "user",
            content: currentMessage
          }
        ]
      })
    });

    const result = await response.json();
    if (result.choices && result.choices[0]) {
      return {
        response: result.choices[0].message.content,
        context: context
      };
    }
    throw new Error('Failed to handle conversation');
  }

  async analyzeAutomation(data: any): Promise<any> {
    const response = await fetch(`${this.baseUrl}/api/v1/openai/chat/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: "You are an AI assistant that analyzes automation opportunities. Provide insights and recommendations."
          },
          {
            role: "user",
            content: `Analyze these automation requirements: ${JSON.stringify(data, null, 2)}`
          }
        ]
      })
    });

    const result = await response.json();
    if (result.choices && result.choices[0]) {
      return {
        score: 85,
        improvements: result.choices[0].message.content,
        confidence: 0.9
      };
    }
    throw new Error('Failed to analyze automation');
  }

  async analyzeChatbot(data: any): Promise<any> {
    const response = await fetch(`${this.baseUrl}/api/v1/openai/chat/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: "You are an AI assistant that analyzes chatbot requirements. Provide recommendations for improvement."
          },
          {
            role: "user",
            content: `Analyze these chatbot requirements: ${JSON.stringify(data, null, 2)}`
          }
        ]
      })
    });

    const result = await response.json();
    if (result.choices && result.choices[0]) {
      return {
        score: 80,
        improvements: result.choices[0].message.content,
        confidence: 0.85
      };
    }
    throw new Error('Failed to analyze chatbot');
  }

  async analyzeAgent(data: any): Promise<any> {
    const response = await fetch(`${this.baseUrl}/api/v1/openai/chat/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: "You are an AI assistant that analyzes AI agent requirements. Provide optimization suggestions."
          },
          {
            role: "user",
            content: `Analyze these AI agent requirements: ${JSON.stringify(data, null, 2)}`
          }
        ]
      })
    });

    const result = await response.json();
    if (result.choices && result.choices[0]) {
      return {
        score: 90,
        improvements: result.choices[0].message.content,
        confidence: 0.95
      };
    }
    throw new Error('Failed to analyze agent');
  }

  async generateCoverLetter(jobDescription: string, jobTitle: string, clientName: string): Promise<any> {
    const response = await fetch(`${this.baseUrl}/api/v1/openai/chat/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: "You are an AI assistant that generates professional cover letters. Create compelling, personalized content."
          },
          {
            role: "user",
            content: `Generate a cover letter for a ${jobTitle} position at ${clientName}. Job description: ${jobDescription}`
          }
        ]
      })
    });

    const result = await response.json();
    if (result.choices && result.choices[0]) {
      return result.choices[0].message.content;
    }
    throw new Error('Failed to generate cover letter');
  }

  async analyzeBlogIdeas(topic: string, audience: string): Promise<any> {
    const response = await fetch(`${this.baseUrl}/api/v1/openai/chat/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: "You are an AI assistant that generates blog ideas. Provide creative, engaging topics."
          },
          {
            role: "user",
            content: `Generate 5 blog ideas about ${topic} for ${audience}. Include catchy titles and brief descriptions.`
          }
        ]
      })
    });

    const result = await response.json();
    if (result.choices && result.choices[0]) {
      const ideas = result.choices[0].message.content.split('\n').filter((idea: string) => idea.trim());
      return ideas.map((idea: string, index: number) => ({
        title: idea,
        description: `Blog post ${index + 1} about ${topic}`,
        slug: `blog-idea-${index + 1}`
      }));
    }
    throw new Error('Failed to analyze blog ideas');
  }
}

// Singleton client instance with environment configuration
export const anythingLLMClient = new AnythingLLMClient();

// Type declarations for method interfaces
export interface ContentGenerationResult {
  content: string;
  suggestions: string[];
  metadata: {
    tokensUsed: number;
    workspace: string;
  };
}

export interface AnalysisResult {
  score: number;
  improvements: string[];
  confidence: number;
}