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
  blog: 'blog-assistant',
  page: 'portfolio-content',
  project: 'projects'
};

const CONTENT_PROMPTS = {
  blog: {
    ideaPrompt: (topic: string) => `Generate 5 blog post ideas about "${topic}". For each idea provide: title, description (2-3 sentences), key points to cover, target audience, and SEO keywords.`,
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
  
  // Step 1: Topic Input
  const [topic, setTopic] = useState(initialData?.topic || '');
  const [context, setContext] = useState(initialData?.context || '');
  
  // Step 2: Ideas Generation
  const [ideas, setIdeas] = useState<ContentIdea[]>([]);
  const [selectedIdea, setSelectedIdea] = useState<ContentIdea | null>(null);
  const [generatingIdeas, setGeneratingIdeas] = useState(false);
  
  // Step 3: Content Generation
  const [formData, setFormData] = useState({
    title: initialData?.title || '',
    shortDescription: initialData?.shortDescription || '',
    content: initialData?.content || '',
    tags: initialData?.tags || [],
    category: initialData?.category || '',
    status: initialData?.status || 'draft'
  });
  const [generatingContent, setGeneratingContent] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  const generateIdeas = async () => {
    if (!topic.trim()) return;
    
    setGeneratingIdeas(true);
    try {
      const workspace = WORKSPACE_MAP[type];
      const prompt = CONTENT_PROMPTS[type].ideaPrompt(topic);
      
      const response = await anythingLLMClient.chatWithWorkspace(workspace, prompt);
      
      if (response?.textResponse) {
        // Parse AI response into structured ideas
        const ideaBlocks = response.textResponse.split(/\d+\./).filter(block => block.trim());
        const parsedIdeas = ideaBlocks.slice(0, 5).map((block, index) => {
          const lines = block.trim().split('\n').filter(line => line.trim());
          const title = lines[0]?.replace(/^[*\-]?\s*/, '') || `${type} Idea ${index + 1}`;
          
          return {
            id: `idea-${index + 1}`,
            title: title.substring(0, 100),
            description: lines.slice(1, 3).join(' ').trim().substring(0, 200),
            outline: lines.slice(3).filter(line => line.includes('-') || line.includes('•')),
            metadata: { originalBlock: block.trim() }
          };
        });
        
        setIdeas(parsedIdeas);
        setStep('ideas');
      }
    } catch (error) {
      console.error('Failed to generate ideas:', error);
    } finally {
      setGeneratingIdeas(false);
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
    
    setGeneratingContent(true);
    try {
      const workspace = WORKSPACE_MAP[type];
      const prompt = CONTENT_PROMPTS[type].contentPrompt(selectedIdea);
      
      const response = await anythingLLMClient.chatWithWorkspace(workspace, prompt);
      
      if (response?.textResponse) {
        setFormData(prev => ({
          ...prev,
          content: response.textResponse
        }));
        setStep('edit');
      }
    } catch (error) {
      console.error('Failed to generate content:', error);
    } finally {
      setGeneratingContent(false);
    }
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
    <div className="space-y-6">
      {/* Progress Indicator */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            {['input', 'ideas', 'generate', 'edit'].map((s, index) => (
              <div key={s} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  step === s ? 'bg-primary text-primary-foreground' : 
                  ['input', 'ideas', 'generate', 'edit'].indexOf(step) > index ? 'bg-green-500 text-white' : 
                  'bg-muted text-muted-foreground'
                }`}>
                  {index + 1}
                </div>
                {index < 3 && <div className={`w-16 h-1 mx-2 ${
                  ['input', 'ideas', 'generate', 'edit'].indexOf(step) > index ? 'bg-green-500' : 'bg-muted'
                }`} />}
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
              disabled={generatingIdeas || !topic.trim()}
              className="w-full"
            >
              {generatingIdeas ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Generating Ideas...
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
              disabled={generatingContent}
              className="w-full"
            >
              {generatingContent ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Writing Content...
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