'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Loader2, Lightbulb, Wand2, FileText, Save, Eye } from 'lucide-react';
import { anythingLLMClient } from './anything-llm-client';
import { AIThinkingBox, useAIThinking } from './ai-thinking-box';

interface ContentIdea {
  id: string;
  title: string;
  description: string;
  outline: string[];
  metadata: Record<string, any>;
}

interface ContentGeneratorProps {
  type: 'blog' | 'page' | 'project';
  onSave?: (content: any) => void;
  initialData?: any;
}

const WORKSPACE_MAP = {
  blog: 'blog',           // ✅ Available
  page: 'main',           // Use 'main' for pages
  project: 'solutions-hub' // ✅ Available
};

const CONTENT_PROMPTS = {
  blog: {
    ideaPrompt: (topic: string) => `Generate 5 blog post ideas about ${topic}. For each idea, provide the information in this exact format without asterisks, quotation marks, or incomplete text. Separate each idea with a blank line:

Title: [compelling blog post title here]
Description: [2-3 full sentences about the post's content]
Key Points: [key point 1], [key point 2], [key point 3]
Target Audience: [description of target readers]
SEO Keywords: [keyword1], [keyword2], [keyword3], [keyword4], [keyword5]

Example:
Title: The Future of AI in Business Automation
Description: AI is revolutionizing how businesses operate by automating repetitive tasks. This post explores the benefits of AI automation and provides practical tips for implementation. Readers will learn about the latest AI tools and strategies.
Key Points: Understanding AI basics, Choosing the right tools, Implementation strategies, Measuring ROI
Target Audience: Business owners, managers, and entrepreneurs interested in technology
SEO Keywords: AI automation, business technology, artificial intelligence, automation tools, productivity

Ensure complete information for each idea.`,
    contentPrompt: (idea: ContentIdea) => `Write a comprehensive blog post titled "${idea.title}". Include: engaging introduction, well-structured body with subheadings, practical examples, strong conclusion with CTA. Make it 800-1200 words, SEO-friendly, and use markdown formatting.`
  },
  page: {
    ideaPrompt: (topic: string) => `Generate 5 website page ideas about "${topic}". For each idea provide: page title, purpose/description, main sections to include, target audience, and key messaging.`,
    contentPrompt: (idea: ContentIdea) => `Create professional website page content for "${idea.title}". Include: compelling headline, clear value proposition, main content sections, benefits/features, and call-to-action. Use markdown formatting and make it conversion-focused.`
  },
  project: {
    ideaPrompt: (topic: string) => `Generate 5 project ideas related to "${topic}". For each idea provide: project title, short description, long description, key features, technologies needed, and potential demo scenarios.`,
    contentPrompt: (idea: ContentIdea) => `Create detailed project documentation for "${idea.title}". Include: project overview, features list, technical implementation details, benefits, use cases, and demo instructions. Use markdown formatting.`
  }
};

export function ContentGenerator({ type, onSave, initialData }: ContentGeneratorProps) {
  const [mounted, setMounted] = useState(false);
  const [step, setStep] = useState<'input' | 'ideas' | 'generate' | 'edit'>('input');

  // AI Thinking hook
  const thinking = useAIThinking(`AI ${type.charAt(0).toUpperCase() + type.slice(1)} Assistant`);

  // Step 1: Topic Input
  const [topic, setTopic] = useState(initialData?.topic || '');
  const [context, setContext] = useState(initialData?.context || '');
  
  // Step 2: Ideas Generation
  const [ideas, setIdeas] = useState<ContentIdea[]>([]);
  const [selectedIdea, setSelectedIdea] = useState<ContentIdea | null>(null);

  // Step 3: Content Generation
  const [formData, setFormData] = useState({
    title: initialData?.title || '',
    shortDescription: initialData?.shortDescription || '',
    content: initialData?.content || '',
    tags: initialData?.tags || [],
    category: initialData?.category || '',
    status: initialData?.status || 'draft'
  });
  
  useEffect(() => {
    setMounted(true);
  }, []);

  const generateIdeas = async () => {
    if (!topic.trim()) return;

    // Start AI thinking process and create initial step
    thinking.startThinking(`Generating ${type} ideas about "${topic}"`);

    try {
      const workspace = WORKSPACE_MAP[type];
      const prompt = CONTENT_PROMPTS[type].ideaPrompt(topic);

      // Step 1: Connecting to workspace
      const connectStep = thinking.addStep(
        `Connecting to ${workspace} workspace`,
        `Establishing connection to AnythingLLM workspace and preparing AI for your topic...`
      );

      // Show immediate thinking activity
      const thinkingStep = thinking.addStep(
        'AI is analyzing your request',
        'Processing your topic, analyzing context, and planning the best approach for generating creative ideas...'
      );

      const response = await anythingLLMClient.chatWithWorkspace(workspace, prompt);
      thinking.updateStep(thinkingStep, { content: 'AI request sent, waiting for response and creative insights...' });

      thinking.completeStep(connectStep, `Connected to ${workspace} - AI is thinking about your topic`);
      thinking.completeStep(thinkingStep, 'AI has processed your request and is generating comprehensive ideas');

      // Step 3: Processing and analyzing response
      const processStep = thinking.addStep(
        'Processing AI response',
        'Parsing the generated content, extracting ideas, and structuring them for you...'
      );

      if (response?.textResponse) {
        // Extract thinking content if present
        const thinkMatch = response.textResponse.match(/<think>[\s\S]*?<\/think>/g);
        let thinkingContent = '';
        if (thinkMatch) {
          thinkingContent = thinkMatch.join(' ').replace(/<think>|<\/think>/g, '').trim();
          thinking.updateStep(processStep, { content: `AI thinking: "${thinkingContent.substring(0, 150)}..."` });
        }

        let cleanResponse = response.textResponse.replace(/<think>[\s\S]*?<\/think>/g, '').trim();
        thinking.updateStep(processStep, { content: 'Extracted thinking insights, now parsing structured ideas...' });

        console.log('Clean response:', cleanResponse);
        console.log('Thinking content:', thinkingContent);

        const blocks = cleanResponse.split(/\n\n/).filter(block => block.trim());
        const parsedIdeas = blocks.slice(0, 5).map((block, index) => {
          thinking.updateStep(processStep, { content: `Processing idea ${index + 1} of ${Math.min(blocks.length, 5)}...` });

          const lines = block.split('\n').map(line => line.trim()).filter(line => line);
          let title = '';
          let description = '';
          let outline: string[] = [];
          let audience = '';
          let keywords = '';

          for (const line of lines) {
            if (line.startsWith('Title:')) {
              title = line.replace('Title:', '').trim();
            } else if (line.startsWith('Description:')) {
              description = line.replace('Description:', '').trim();
            } else if (line.startsWith('Key Points:')) {
              const pointsStr = line.replace('Key Points:', '').trim();
              outline = pointsStr.split(',').map(p => p.trim()).filter(p => p);
            } else if (line.startsWith('Target Audience:')) {
              audience = line.replace('Target Audience:', '').trim();
            } else if (line.startsWith('SEO Keywords:')) {
              const kwStr = line.replace('SEO Keywords:', '').trim();
              keywords = kwStr;
            }
          }

          if (!title) title = `${type} Idea ${index + 1}`;

          return {
            id: `idea-${index + 1}`,
            title: title.substring(0, 100),
            description: `${description} Target: ${audience}. Keywords: ${keywords}`.substring(0, 300),
            outline: outline.slice(0, 5),
            metadata: { originalBlock: block.trim() }
          };
        });

        setIdeas(parsedIdeas);
        setStep('ideas');

        thinking.completeStep(processStep, `Successfully processed ${parsedIdeas.length} creative ideas for you!`);
      } else {
        throw new Error('No response received from AI');
      }
    } catch (error: any) {
      console.error('Failed to generate ideas:', error);

      const errorStep = thinking.addStep(
        'Error occurred',
        `Failed to generate ideas: ${error.message}`,
        'error'
      );

      // Provide fallback
      const fallbackStep = thinking.addStep(
        'Creating backup ideas',
        'Since AI had trouble, generating some solid fallback ideas based on your topic...'
      );

      const fallbackIdeas = generateFallbackIdeas(topic, type);
      thinking.completeStep(fallbackStep, `Created ${fallbackIdeas.length} fallback ideas as backup`);

      setIdeas(fallbackIdeas);
      setStep('ideas');
    } finally {
      thinking.stopThinking();
    }
  };

  const selectIdea = (idea: ContentIdea) => {
    setSelectedIdea(idea);
    setFormData(prev => ({
      ...prev,
      title: idea.title,
      shortDescription: idea.description,
      category: topic,
      tags: [topic.toLowerCase().replace(/\s+/g, '-')]
    }));
    setStep('generate');
  };

  const generateContent = async () => {
    if (!selectedIdea) return;

    thinking.startThinking(`Writing "${selectedIdea.title}"`);

    try {
      const workspace = WORKSPACE_MAP[type];
      const prompt = CONTENT_PROMPTS[type].contentPrompt(selectedIdea);

      // Step 1: Preparing content generation
      const prepStep = thinking.addStep(
        'Preparing content generation',
        `Setting up AI writer for "${selectedIdea.title}" and organizing the outline...`
      );

      thinking.updateStep(prepStep, { content: 'AI is preparing the writing environment and structuring the content plan...' });

      // Step 2: Starting content creation
      const writeStep = thinking.addStep(
        'AI is crafting your content',
        `Writing engaging, well-structured content based on your idea. Planning the structure and key points to cover...`
      );

      const response = await anythingLLMClient.chatWithWorkspace(workspace, prompt);
      thinking.updateStep(writeStep, { content: 'AI has started writing, weaving together comprehensive content with proper structure...' });

      thinking.completeStep(prepStep, 'Content framework established');

      if (response?.textResponse) {
        thinking.updateStep(writeStep, { content: 'Content created! Now finalizing formatting and structure...' });

        // Step 3: Finalizing content
        const finalizeStep = thinking.addStep(
          'Finalizing and polishing',
          'Applying final formatting, ensuring smooth flow, and preparing for editing...'
        );

        setFormData(prev => ({
          ...prev,
          content: response.textResponse
        }));

        thinking.completeStep(writeStep, `Successfully created ${response.textResponse.length} characters of engaging content`);
        thinking.completeStep(finalizeStep, 'Content finalized and ready for your review and polish!');

        setStep('edit');
      } else {
        throw new Error('No content generated');
      }
    } catch (error: any) {
      console.error('Failed to generate content:', error);

      thinking.addStep(
        'Content generation failed',
        `Error: ${error.message}`,
        'error'
      );
    } finally {
      thinking.stopThinking();
    }
  };

  const generateFallbackIdeas = (topic: string, type: string): ContentIdea[] => {
    const templates = {
      blog: [
        `Getting Started with ${topic}`,
        `Advanced ${topic} Techniques`,
        `Common ${topic} Mistakes to Avoid`,
        `${topic} Best Practices`,
        `The Future of ${topic}`
      ],
      page: [
        `About ${topic}`,
        `${topic} Services`,
        `Why Choose ${topic}`,
        `${topic} Solutions`,
        `Contact Us About ${topic}`
      ],
      project: [
        `${topic} Management System`,
        `${topic} Analytics Dashboard`,
        `${topic} Mobile App`,
        `${topic} API Integration`,
        `${topic} Automation Tool`
      ]
    };

    return templates[type].map((title, index) => ({
      id: `fallback-${index + 1}`,
      title,
      description: `A comprehensive ${type} focused on ${topic} with practical insights and actionable information.`,
      outline: [`Key concepts of ${topic}`, `Implementation strategies`, `Best practices and tips`],
      metadata: { source: 'fallback' }
    }));
  };

  const handleSave = () => {
    if (onSave) {
      onSave({
        ...formData,
        type,
        createdAt: new Date().toISOString(),
        id: Date.now().toString()
      });
    }
  };

  if (!mounted) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center p-8">
          <Loader2 className="w-6 h-6 animate-spin" />
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto p-4">
      {/* Progress Indicator */}
      <Card>
        <CardContent className="p-4">
          <div className="flex justify-center space-x-4">
            {[
              { key: 'input', label: 'Topic' },
              { key: 'ideas', label: 'Ideas' },
              { key: 'generate', label: 'Generate' },
              { key: 'edit', label: 'Edit' }
            ].map((s, index) => (
              <div key={s.key} className="flex flex-col items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium mb-2 ${
                  step === s.key ? 'bg-primary text-primary-foreground' :
                  ['input', 'ideas', 'generate', 'edit'].indexOf(step) > index ? 'bg-green-500 text-white' :
                  'bg-gray-300 text-gray-600'
                }`}>
                  {index + 1}
                </div>
                <span className={`text-xs ${
                  step === s.key ? 'text-primary font-medium' : 'text-gray-500'
                }`}>{s.label}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Step 1: Topic Input */}
      {step === 'input' && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-yellow-500" />
              What do you want to create?
            </CardTitle>
            <CardDescription>
              Tell me about the {type} you want to create. I'll generate ideas for you.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Topic or Theme</Label>
              <Input
                placeholder={`e.g., ${type === 'blog' ? 'AI automation tips' : type === 'page' ? 'About my services' : 'Customer management system'}`}
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && generateIdeas()}
              />
            </div>
            
            <div className="space-y-2">
              <Label>Additional Context (Optional)</Label>
              <Textarea
                placeholder="Any specific requirements, target audience, or details..."
                value={context}
                onChange={(e) => setContext(e.target.value)}
                rows={3}
              />
            </div>

            <Button
              onClick={generateIdeas}
              disabled={thinking.isThinking || !topic.trim()}
              className="w-full"
            >
              {thinking.isThinking ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  AI is Thinking...
                </>
              ) : (
                <>
                  <Wand2 className="w-4 h-4 mr-2" />
                  Generate Ideas
                </>
              )}
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Step 2: Select Idea */}
      {step === 'ideas' && (
        <Card>
          <CardHeader>
            <CardTitle>Choose Your Favorite Idea</CardTitle>
            <CardDescription>
              I generated {ideas.length} ideas for your {type}. Click on one to continue.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* AI Thinking Box - Always at the top when visible */}
            <AIThinkingBox
              isVisible={thinking.isThinking || thinking.steps.length > 0}
              isProcessing={thinking.isThinking}
              title={thinking.title}
              steps={thinking.steps}
            />
            {ideas.map((idea) => (
              <Card key={idea.id} className="p-4 cursor-pointer hover:bg-muted/50 transition-colors border-2 hover:border-primary/50" onClick={() => selectIdea(idea)}>
                <div className="space-y-2">
                  <h3 className="font-semibold">{idea.title}</h3>
                  <p className="text-sm text-muted-foreground">{idea.description}</p>
                  {idea.outline.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                      {idea.outline.slice(0, 3).map((point, i) => (
                        <Badge key={i} variant="outline" className="text-xs">
                          {point.replace(/^[*\-•]\s*/, '').substring(0, 20)}...
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
              </Card>
            ))}
            
            <Button variant="outline" onClick={() => setStep('input')} className="w-full">
              ← Generate Different Ideas
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Step 3: Generate Content */}
      {step === 'generate' && selectedIdea && (
        <Card>
          <CardHeader>
            <CardTitle>Ready to Generate Content</CardTitle>
            <CardDescription>
              Selected: "{selectedIdea.title}". I'll now create the full content for you.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-muted p-4 rounded-lg">
              <h3 className="font-medium mb-2">{selectedIdea.title}</h3>
              <p className="text-sm text-muted-foreground">{selectedIdea.description}</p>
            </div>

            <Button
              onClick={generateContent}
              disabled={thinking.isThinking}
              className="w-full"
            >
              {thinking.isThinking ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  AI is Writing...
                </>
              ) : (
                <>
                  <FileText className="w-4 h-4 mr-2" />
                  Generate Full Content
                </>
              )}
            </Button>
            
            <Button variant="outline" onClick={() => setStep('ideas')} className="w-full">
              ← Choose Different Idea
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Step 4: Edit & Save */}
      {step === 'edit' && (
        <Card>
          <CardHeader>
            <CardTitle>Edit & Publish</CardTitle>
            <CardDescription>
              Review and customize your {type} before publishing.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Title</Label>
                <Input
                  value={formData.title}
                  onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label>Category</Label>
                <Input
                  value={formData.category}
                  onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Short Description</Label>
              <Textarea
                value={formData.shortDescription}
                onChange={(e) => setFormData(prev => ({ ...prev, shortDescription: e.target.value }))}
                rows={2}
              />
            </div>

            <div className="space-y-2">
              <Label>Content</Label>
              <Textarea
                value={formData.content}
                onChange={(e) => setFormData(prev => ({ ...prev, content: e.target.value }))}
                rows={20}
                className="font-mono text-sm"
              />
            </div>

            <div className="flex gap-2">
              <Button onClick={handleSave} className="flex-1">
                <Save className="w-4 h-4 mr-2" />
                Save & Publish
              </Button>
              <Button variant="outline" className="flex-1">
                <Eye className="w-4 h-4 mr-2" />
                Preview
              </Button>
            </div>
            
            <Button variant="outline" onClick={() => setStep('generate')} className="w-full">
              ← Regenerate Content
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}