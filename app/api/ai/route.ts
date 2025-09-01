import { NextRequest, NextResponse } from 'next/server';
import { AnythingLLMClient, anythingLLMClient } from '@/components/ai/anything-llm-client';

export async function POST(request: NextRequest) {
  try {
    const { action, data } = await request.json();
    console.log('AI API called with action:', action);

    switch (action) {
      case 'analyzeForm':
        try {
          // Use the singleton client instance
          const analysis = await anythingLLMClient.analyzeFormData(data.formType, data.formData);
          console.log('Analysis result: Success');
          return NextResponse.json({ success: true, analysis });
        } catch (error) {
          console.error('AI analysis error:', error);
          return NextResponse.json({ success: false, error: 'AI analysis failed' });
        }

      case 'generateIdeas':
        try {
          if (data.category === 'blog') {
            // Use blog-assistant workspace for blog topics
            const llmClient = new AnythingLLMClient();
            const blogPrompt = `Generate 5 creative blog post ideas about ${data.topic || 'general topics'} for blog readers. Include catchy titles and brief descriptions.`;
            const blogResponse = await llmClient.chatWithWorkspace('blog-assistant', blogPrompt);
            
            // Process the response into the expected format
            const blogText = blogResponse.text || blogResponse.response || '';
            const blogIdeas = blogText.split('\n')
              .filter((line: string) => line.trim().length > 0)
              .map((idea: string, index: number) => {
                // Try to extract title and description
                const titleEnd = idea.indexOf('.');
                const title = titleEnd > 0 ? 
                  idea.substring(0, titleEnd).replace(/^\d+\.\s*/, '') : 
                  `Blog Idea ${index + 1}`;
                const description = titleEnd > 0 ? 
                  idea.substring(titleEnd + 1).trim() : 
                  idea.trim();
                  
                return {
                  title,
                  description,
                  shortDescription: description
                };
              });
            
            console.log('Blog ideas generated:', blogIdeas.length);
            return NextResponse.json({ success: true, ideas: blogIdeas });
          } else {
            // Use projects workspace for project ideas
            const llmClient = new AnythingLLMClient();
            const projectPrompt = `Generate 3 innovative project ideas for ${data.category || 'technology'} category. For each idea, provide title, description, features, and technologies.`;
            const projectResponse = await llmClient.chatWithWorkspace('projects', projectPrompt);
            
            // Process the response into the expected format
            const projectText = projectResponse.text || projectResponse.response || '';
            const projectSections = projectText.split(/(?=\d+\.\s*Project)/);
            const projectIdeas = projectSections.filter(Boolean).map((section: string, index: number) => {
              const titleMatch = section.match(/Project\s*\d+:?\s*([^\n]+)/);
              const title = titleMatch && titleMatch[1] ? 
                titleMatch[1].trim() : 
                `Project Idea ${index + 1}`;
              
              return {
                title: title,
                shortDescription: section.substring(0, 100) + '...',
                longDescription: section,
                features: ['Feature 1', 'Feature 2', 'Feature 3'],
                technologies: ['React', 'Node.js', 'TypeScript'],
                demoSlug: `demo-${index + 1}`
              };
            });
            
            console.log('Project ideas generated:', projectIdeas.length);
            return NextResponse.json({ success: true, ideas: projectIdeas });
          }
        } catch (error) {
          console.error('Generate ideas error:', error);
          return NextResponse.json({ success: false, error: 'No ideas generated' });
        }

      case 'improveBlog':
        try {
          // Use blog-assistant workspace for blog improvements
          const llmClient = new AnythingLLMClient();
          
          const improvePrompt = `Please improve this blog post titled "${data.title || 'Blog Post'}":\n\n${data.content || 'No content provided'}\n\nImprove the content, provide a better title, suggest relevant tags, and create a compelling excerpt.`;
          const improveResponse = await llmClient.chatWithWorkspace('blog-assistant', improvePrompt);
          
          // Process the response
          const improveText = improveResponse.text || improveResponse.response || '';
          
          // Extract title, content, and other elements from the response
          const titleMatch = improveText.match(/Title:\s*([^\n]+)/);
          const excerptMatch = improveText.match(/Excerpt:\s*([^\n]+)/);
          const tagsMatch = improveText.match(/Tags:\s*([^\n]+)/);
          
          const improvements = {
            improvedTitle: titleMatch ? titleMatch[1] : data.title,
            excerpt: excerptMatch ? excerptMatch[1] : improveText.substring(0, 150) + '...',
            content: improveText.replace(/Title:\s*[^\n]+\n/, '')
                              .replace(/Excerpt:\s*[^\n]+\n/, '')
                              .replace(/Tags:\s*[^\n]+\n/, ''),
            tags: tagsMatch ? tagsMatch[1].split(',').map((tag: string) => tag.trim()) : ['blog', 'improved', 'ai'],
            metaDescription: excerptMatch ? excerptMatch[1] : improveText.substring(0, 160)
          };
          
          console.log('Blog improvements generated');
          return NextResponse.json({ success: true, improvements });
        } catch (error) {
          console.error('Improve blog error:', error);
          return NextResponse.json({ success: false, error: 'No improvements generated' });
        }

      case 'generatePage':
        try {
          // Use portfolio-content workspace for page content
          const llmClient = new AnythingLLMClient();
          
          const pagePrompt = `Generate content for a ${data.pageType || 'business'} page about ${data.topic || 'general topic'}. Include title, main content, and meta description.`;
          const pageResponse = await llmClient.chatWithWorkspace('portfolio-content', pagePrompt);
          
          // Process the response
          const pageText = pageResponse.text || pageResponse.response || '';
          
          // Extract title from the first line if possible
          const pageTitle = pageText.split('\n')[0].replace(/^#\s*/, '');
          
          const pageContent = {
            title: pageTitle || data.topic || 'New Page',
            content: pageText,
            metaDescription: pageText.substring(0, 160),
            slug: (data.topic || 'page').toLowerCase().replace(/\s+/g, '-')
          };
          
          console.log('Page content generated');
          return NextResponse.json({ success: true, pageContent });
        } catch (error) {
          console.error('Generate page error:', error);
          return NextResponse.json({ success: false, error: 'Page generation failed' });
        }

      case 'handleInquiry':
        try {
          // Use client-support workspace for general inquiries
          const llmClient = new AnythingLLMClient();
          
          const inquiryResponse = await llmClient.chatWithWorkspace('client-support', data.message);
          const response = inquiryResponse.text || inquiryResponse.response || '';
          
          if (!response) {
            throw new Error('Empty response from AI service');
          }
          
          console.log('Inquiry response generated');
          return NextResponse.json({ success: true, response });
        } catch (error) {
          console.error('Handle inquiry error:', error);
          return NextResponse.json({ success: false, error: 'Failed to process inquiry' });
        }

      case 'conversation':
        try {
          // Use the client-support workspace for conversations
          const llmClient = new AnythingLLMClient();
          const conversationResponse = await llmClient.chatWithWorkspace('client-support', data.currentMessage);
          
          // The response from AnythingLLM workspace chat contains the text in a 'text' property
          const responseText = conversationResponse.text || conversationResponse.response || '';
          
          if (!responseText) {
            throw new Error('Empty response from AI service');
          }
          
          console.log('Conversation response generated');
          return NextResponse.json({ 
            success: true, 
            conversation: { response: responseText } 
          });
        } catch (error) {
          console.error('Conversation error:', error);
          return NextResponse.json({ success: false, error: 'Failed to get conversation response' });
        }

      case 'workspaceChat':
        try {
          const { workspaceSlug, message } = data;
          if (!workspaceSlug || !message) {
            throw new Error('Missing required parameters: workspaceSlug or message');
          }
          
          const llmClient = new AnythingLLMClient();
          const llmResponse = await llmClient.chatWithWorkspace(workspaceSlug, message);
          
          console.log(`Workspace chat with ${workspaceSlug} successful`);
          return NextResponse.json({ success: true, response: llmResponse });
        } catch (error) {
          console.error('Workspace chat error:', error);
          return NextResponse.json({ success: false, error: 'Failed to chat with workspace' });
        }

      // Updated these cases to use AnythingLLM instead of GeminiAI
      case 'analyzeAutomation':
        // Implement using AnythingLLM or remove if not needed
        return NextResponse.json({ success: false, error: 'Not implemented' });

      case 'analyzeChatbot':
        // Implement using AnythingLLM or remove if not needed
        return NextResponse.json({ success: false, error: 'Not implemented' });

      case 'analyzeAgent':
        // Implement using AnythingLLM or remove if not needed
        return NextResponse.json({ success: false, error: 'Not implemented' });

      case 'generateCoverLetter':
        // Implement using AnythingLLM or remove if not needed
        return NextResponse.json({ success: false, error: 'Not implemented' });

      case 'analyzeBlogIdeas':
        try {
          // Use blog-assistant workspace for blog ideas analysis
          const llmClient = new AnythingLLMClient();
          
          const analysisPrompt = `Analyze and generate 5 blog post ideas about ${data.topic || 'general topics'} for ${data.audience || 'blog readers'}. Include catchy titles and brief descriptions.`;
          const analysisResponse = await llmClient.chatWithWorkspace('blog-assistant', analysisPrompt);
          
          // Process the response
          const analysisText = analysisResponse.text || analysisResponse.response || '';
          if (!analysisText) {
            throw new Error('Empty response from AI service');
          }
          
          const blogIdeasFromAnalysis = analysisText.split('\n')
            .filter((line: string) => line.trim().length > 0)
            .map((idea: string, index: number) => {
              // Try to extract title and description
              const titleEnd = idea.indexOf('.');
              const title = titleEnd > 0 ? 
                idea.substring(0, titleEnd).replace(/^\d+\.\s*/, '') : 
                `Blog Idea ${index + 1}`;
              const description = titleEnd > 0 ? 
                idea.substring(titleEnd + 1).trim() : 
                idea.trim();
                
              return {
                title,
                description,
                slug: `blog-idea-${index + 1}`
              };
            });
          
          console.log('Blog ideas analyzed:', blogIdeasFromAnalysis.length);
          return NextResponse.json({ success: true, ideas: blogIdeasFromAnalysis });
        } catch (error) {
          console.error('Analyze blog ideas error:', error);
          return NextResponse.json({ success: false, error: 'No blog ideas generated' });
        }

      default:
        return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
    }
  } catch (error) {
    console.error('AI API Error:', error);
    return NextResponse.json({
      success: false,
      error: 'AI service error',
      message: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}