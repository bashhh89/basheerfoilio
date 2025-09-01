"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, Sparkles, Lightbulb, Wand2, Copy, ArrowRight, BrainCircuit, CheckCircle2 } from "lucide-react";

interface UnifiedCopilotProps {
  formType: string;
  formData: any;
  onSuggestion: (suggestions: any) => void;
  className?: string;
}

export function UnifiedCopilot({ formType, formData, onSuggestion, className }: UnifiedCopilotProps) {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [lastSuggestions, setLastSuggestions] = useState<any>(null);
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [isClient, setIsClient] = useState(false);
  const [topic, setTopic] = useState('');
  const [generatedIdeas, setGeneratedIdeas] = useState<any[]>([]);
  const [selectedIdea, setSelectedIdea] = useState<any | null>(null);
  const [step, setStep] = useState<'input' | 'ideas' | 'details'>('input');

  useEffect(() => {
    setIsClient(true);
  }, []);

  const analyzeForm = async () => {
    setIsAnalyzing(true);
    setStatusMessage('');
    try {
      const response = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'analyzeForm',
          data: { formType, formData }
        })
      });

      const result = await response.json();
      if (result.success && result.analysis && result.analysis.suggestions) {
        setLastSuggestions(result.analysis);
        onSuggestion(result.analysis.suggestions);
        setStatusMessage('✅ AI suggestions applied!');
      } else {
        setStatusMessage('⚠️ AI service temporarily unavailable. Please try again.');
        console.log('AI analysis failed:', result.error || 'Unknown error');
      }
    } catch (error) {
      console.error('Error analyzing form:', error);
      setStatusMessage('⚠️ Connection error. Please check your internet and try again.');
    } finally {
      setIsAnalyzing(false);
      setTimeout(() => setStatusMessage(''), 3000);
    }
  };

  const generateIdeas = async () => {
    if (formType === 'blog') {
      // For blog, we use the topic input
      if (!topic.trim()) {
        setStatusMessage('⚠️ Please enter a topic first');
        setTimeout(() => setStatusMessage(''), 3000);
        return;
      }
    }

    setIsGenerating(true);
    setStatusMessage('');
    try {
      const response = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'generateIdeas',
          data: { 
            category: formData.category || formType || 'general',
            topic: formType === 'blog' ? topic : undefined
          }
        })
      });

      const result = await response.json();
      if (result.success && result.ideas && result.ideas.length > 0) {
        if (formType === 'blog') {
          // For blog, show the ideas selection flow
          setGeneratedIdeas(result.ideas);
          setStep('ideas');
          setStatusMessage('✅ Blog ideas generated!');
        } else {
          // For other types, apply the first idea directly
          const idea = result.ideas[0];
          onSuggestion({
            title: idea.title,
            shortDescription: idea.shortDescription,
            longDescription: idea.longDescription,
            features: idea.features,
            technologies: idea.technologies,
            demoUrl: `/demo/${idea.demoSlug}`
          });
          setStatusMessage('✅ Project idea applied!');
        }
      } else {
        setStatusMessage('⚠️ AI service temporarily unavailable. Please try again.');
        console.log('Idea generation failed:', result.error || 'No ideas generated');
      }
    } catch (error) {
      console.error('Error generating ideas:', error);
      setStatusMessage('⚠️ Connection error. Please check your internet and try again.');
    } finally {
      setIsGenerating(false);
      setTimeout(() => setStatusMessage(''), 3000);
    }
  };

  const generatePageContent = async () => {
    setIsGenerating(true);
    try {
      const response = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'generatePage',
          data: { 
            pageType: 'business page',
            topic: formData.title || 'professional business page'
          }
        })
      });

      const result = await response.json();
      if (result.success && result.pageContent) {
        onSuggestion({
          title: result.pageContent.title,
          content: result.pageContent.content,
          metaDescription: result.pageContent.metaDescription,
          slug: result.pageContent.slug
        });
        setStatusMessage('✅ Page content generated!');
      } else {
        setStatusMessage('⚠️ AI service temporarily unavailable. Please try again.');
        console.log('Page generation failed:', result.error || 'No content generated');
      }
    } catch (error) {
      console.error('Error generating page content:', error);
      setStatusMessage('⚠️ Connection error. Please check your internet and try again.');
    } finally {
      setIsGenerating(false);
      setTimeout(() => setStatusMessage(''), 3000);
    }
  };

  const improveBlogPost = async () => {
    setIsGenerating(true);
    try {
      const response = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'improveBlog',
          data: { 
            title: formData.title || 'Blog Post',
            content: formData.content || ''
          }
        })
      });

      const result = await response.json();
      if (result.success && result.improvements) {
        onSuggestion({
          title: result.improvements.improvedTitle,
          excerpt: result.improvements.excerpt,
          content: result.improvements.content,
          tags: result.improvements.tags?.join(', ') || '',
          metaDescription: result.improvements.metaDescription
        });
        setStatusMessage('✅ Blog post improved!');
      } else {
        setStatusMessage('⚠️ AI service temporarily unavailable. Please try again.');
        console.log('Blog improvement failed:', result.error || 'No improvements generated');
      }
    } catch (error) {
      console.error('Error improving blog post:', error);
      setStatusMessage('⚠️ Connection error. Please check your internet and try again.');
    } finally {
      setIsGenerating(false);
      setTimeout(() => setStatusMessage(''), 3000);
    }
  };

  const selectIdea = (idea: any) => {
    setSelectedIdea(idea);
    setStep('details');
  };

  const applySuggestion = (idea: any) => {
    onSuggestion({
      title: idea.title,
      excerpt: idea.description || idea.shortDescription,
      content: idea.longDescription || '',
      tags: idea.technologies?.join(', ') || 'blog, ai-generated'
    });
    setStatusMessage('✅ Blog idea applied!');
    setTimeout(() => setStatusMessage(''), 3000);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setStatusMessage('✅ Copied to clipboard!');
    setTimeout(() => setStatusMessage(''), 2000);
  };
  
  const resetFlow = () => {
    setStep('input');
    setSelectedIdea(null);
  };

  // Only render on client to prevent hydration mismatch
  if (!isClient) {
    return null;
  }

  // For blog type, show the topic input and idea selection flow
  if (formType === 'blog' && step === 'input') {
    return (
      <Card className={`border-2 border-dashed border-primary/20 ${className}`}>
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2 text-xl">
            <BrainCircuit className="h-6 w-6 text-primary" />
            Blog Copilot
          </CardTitle>
          <CardDescription className="text-base">
            Generate blog ideas and content with AI assistance
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div className="space-y-3">
              <Label htmlFor="topic" className="text-base">What would you like to write about?</Label>
              <Input
                id="topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g., AI in Business, Web Development Trends"
                className="flex-1 h-12 text-base"
              />
              <Button
                onClick={generateIdeas}
                disabled={isGenerating}
                className="w-full h-12"
                size="lg"
              >
                {isGenerating ? (
                  <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                ) : (
                  <Sparkles className="h-5 w-5 mr-2" />
                )}
                <span>Generate Blog Ideas</span>
              </Button>
            </div>
          </div>
          
          {statusMessage && (
            <div className="p-3 bg-muted/20 border border-muted rounded-lg">
              <p className="text-sm">{statusMessage}</p>
            </div>
          )}
        </CardContent>
      </Card>
    );
  }

  // For blog type, show the ideas selection flow
  if (formType === 'blog' && step === 'ideas' && generatedIdeas.length > 0) {
    return (
      <Card className={`border-2 border-dashed border-primary/20 ${className}`}>
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2 text-xl">
            <BrainCircuit className="h-6 w-6 text-primary" />
            Blog Copilot
          </CardTitle>
          <CardDescription className="text-base">
            Generate blog ideas and content with AI assistance
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-semibold text-lg flex items-center gap-2">
                <Lightbulb className="h-5 w-5 text-primary" />
                AI-Generated Ideas
              </h4>
              <Button variant="ghost" size="sm" onClick={resetFlow}>
                Start Over
              </Button>
            </div>
            <div className="space-y-3 max-h-[400px] overflow-y-auto pr-1">
              {generatedIdeas.map((idea, index) => (
                <div key={index} className="p-4 bg-muted/10 hover:bg-muted/20 border border-muted rounded-lg transition-colors">
                  <div className="flex justify-between items-start">
                    <h5 className="font-medium text-base">{idea.title}</h5>
                    <div className="flex gap-1">
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => copyToClipboard(idea.title)}
                        className="h-8 w-8 p-0"
                      >
                        <Copy className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mt-2 mb-3">
                    {idea.shortDescription || idea.description}
                  </p>
                  <div className="flex justify-between items-center">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => selectIdea(idea)}
                      className="text-xs h-8 gap-1"
                    >
                      <ArrowRight className="h-3 w-3" />
                      View Details
                    </Button>
                    <Button
                      size="sm"
                      onClick={() => applySuggestion(idea)}
                    >
                      Use This Idea
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {statusMessage && (
            <div className="p-3 bg-muted/20 border border-muted rounded-lg">
              <p className="text-sm">{statusMessage}</p>
            </div>
          )}
        </CardContent>
      </Card>
    );
  }

  // For blog type, show the idea details
  if (formType === 'blog' && step === 'details' && selectedIdea) {
    return (
      <Card className={`border-2 border-dashed border-primary/20 ${className}`}>
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2 text-xl">
            <BrainCircuit className="h-6 w-6 text-primary" />
            Blog Copilot
          </CardTitle>
          <CardDescription className="text-base">
            Generate blog ideas and content with AI assistance
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-semibold text-lg flex items-center gap-2">
                <Lightbulb className="h-5 w-5 text-primary" />
                Blog Idea Details
              </h4>
              <Button variant="ghost" size="sm" onClick={() => setStep('ideas')}>
                Back to Ideas
              </Button>
            </div>
            
            <div className="p-4 bg-muted/10 border border-muted rounded-lg">
              <h5 className="font-medium text-lg">{selectedIdea.title}</h5>
              
              <div className="mt-4 space-y-3">
                <div>
                  <h6 className="text-xs text-muted-foreground uppercase">Description</h6>
                  <p className="text-sm mt-1">{selectedIdea.shortDescription || selectedIdea.description}</p>
                </div>
                
                {selectedIdea.longDescription && (
                  <div>
                    <h6 className="text-xs text-muted-foreground uppercase">Full Content</h6>
                    <p className="text-sm mt-1 whitespace-pre-line">{selectedIdea.longDescription}</p>
                  </div>
                )}
                
                {selectedIdea.technologies && selectedIdea.technologies.length > 0 && (
                  <div>
                    <h6 className="text-xs text-muted-foreground uppercase">Suggested Tags</h6>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {selectedIdea.technologies.map((tag: string, i: number) => (
                        <span key={i} className="px-2 py-1 text-xs bg-muted rounded-md">{tag}</span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              
              <Button
                onClick={() => applySuggestion(selectedIdea)}
                className="w-full mt-4 h-12"
                size="lg"
              >
                <CheckCircle2 className="h-5 w-5 mr-2" />
                Apply to Blog Form
              </Button>
            </div>
          </div>
          
          {statusMessage && (
            <div className="p-3 bg-muted/20 border border-muted rounded-lg">
              <p className="text-sm">{statusMessage}</p>
            </div>
          )}
        </CardContent>
      </Card>
    );
  }

  // For all other types (project, page, etc.), show the standard copilot interface
  return (
    <Card className={`border-2 border-dashed border-primary/20 ${className || 'bg-primary/5'}`}>
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-xl">
          <Sparkles className="h-6 w-6 text-primary" />
          AI Copilot
        </CardTitle>
        <CardDescription className="text-base">
          Let AI help you create amazing content
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <Button
            onClick={analyzeForm}
            disabled={isAnalyzing}
            variant="outline"
            className="w-full h-12"
            size="lg"
          >
            {isAnalyzing ? (
              <Loader2 className="h-5 w-5 mr-2 animate-spin" />
            ) : (
              <Lightbulb className="h-5 w-5 mr-2" />
            )}
            {isAnalyzing ? 'Analyzing...' : 'Smart Suggestions'}
          </Button>
          {formType === 'project' && (
            <Button
              onClick={generateIdeas}
              disabled={isGenerating}
              variant="outline"
              className="w-full h-12"
              size="lg"
            >
              {isGenerating ? (
                <Loader2 className="h-5 w-5 mr-2 animate-spin" />
              ) : (
                <Wand2 className="h-5 w-5 mr-2" />
              )}
              {isGenerating ? 'Generating...' : 'Generate Ideas'}
            </Button>
          )}
          {formType === 'page' && (
            <Button
              onClick={generatePageContent}
              disabled={isGenerating}
              variant="outline"
              className="w-full h-12"
              size="lg"
            >
              {isGenerating ? (
                <Loader2 className="h-5 w-5 mr-2 animate-spin" />
              ) : (
                <Wand2 className="h-5 w-5 mr-2" />
              )}
              {isGenerating ? 'Generating...' : 'Generate Content'}
            </Button>
          )}

          {formType === 'blog-post' && (
            <Button
              onClick={improveBlogPost}
              disabled={isGenerating}
              variant="outline"
              className="w-full h-12"
              size="lg"
            >
              {isGenerating ? (
                <Loader2 className="h-5 w-5 mr-2 animate-spin" />
              ) : (
                <Wand2 className="h-5 w-5 mr-2" />
              )}
              {isGenerating ? 'Improving...' : 'Improve Content'}
            </Button>
          )}
        </div>

        {lastSuggestions && (
          <div className="mt-4 p-4 bg-muted/10 border border-muted rounded-lg">
            <h4 className="font-semibold text-base mb-2 flex items-center gap-2">
              <Lightbulb className="h-5 w-5 text-primary" />
              AI Insights
            </h4>
            <p className="text-sm text-muted-foreground">{lastSuggestions.reasoning}</p>
            {lastSuggestions.suggestions.improvements && (
              <div className="mt-3">
                <p className="text-sm font-medium mb-1">Suggestions:</p>
                <ul className="text-sm text-muted-foreground list-disc pl-5 space-y-1">
                  {lastSuggestions.suggestions.improvements.map((improvement: string, i: number) => (
                    <li key={i}>{improvement}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {statusMessage && (
          <div className="p-3 bg-muted/20 border border-muted rounded-lg">
            <p className="text-sm">{statusMessage}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}