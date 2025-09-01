"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Sparkles, Lightbulb, Wand2 } from "lucide-react";

interface AICopilotProps {
  formType: string;
  formData: any;
  onSuggestion: (suggestions: any) => void;
  className?: string;
}

export function AICopilot({ formType, formData, onSuggestion, className }: AICopilotProps) {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [lastSuggestions, setLastSuggestions] = useState<any>(null);
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [isClient, setIsClient] = useState(false);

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
    setIsGenerating(true);
    try {
      const response = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'generateIdeas',
          data: { category: formData.category || 'general' }
        })
      });

      const result = await response.json();
      if (result.success && result.ideas && result.ideas.length > 0) {
        // Apply the first idea as suggestions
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

  // Only render on client to prevent hydration mismatch
  if (!isClient) {
    return null;
  }

  return (
    <Card className={`border-2 border-dashed border-primary/20 bg-primary/5 ${className}`}>
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Sparkles className="h-5 w-5 text-primary" />
          AI Copilot
        </CardTitle>
        <CardDescription>
          Let AnythingLLM help you create amazing content
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <Button
            onClick={analyzeForm}
            disabled={isAnalyzing}
            variant="outline"
            className="w-full"
          >
            {isAnalyzing ? (
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
            ) : (
              <Lightbulb className="h-4 w-4 mr-2" />
            )}
            {isAnalyzing ? 'Analyzing...' : 'Smart Suggestions'}
          </Button>
          {formType === 'project' && (
            <Button
              onClick={generateIdeas}
              disabled={isGenerating}
              variant="outline"
              className="w-full"
            >
              {isGenerating ? (
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              ) : (
                <Wand2 className="h-4 w-4 mr-2" />
              )}
              {isGenerating ? 'Generating...' : 'Generate Ideas'}
            </Button>
          )}
          {formType === 'page' && (
            <Button
              onClick={generatePageContent}
              disabled={isGenerating}
              variant="outline"
              className="w-full"
            >
              {isGenerating ? (
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              ) : (
                <Wand2 className="h-4 w-4 mr-2" />
              )}
              {isGenerating ? 'Generating...' : 'Generate Content'}
            </Button>
          )}

          {formType === 'blog' && (
            <Button
              onClick={improveBlogPost}
              disabled={isGenerating}
              variant="outline"
              className="w-full"
            >
              {isGenerating ? (
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              ) : (
                <Wand2 className="h-4 w-4 mr-2" />
              )}
              {isGenerating ? 'Improving...' : 'Improve Content'}
            </Button>
          )}
        </div>

        {lastSuggestions && (
          <div className="mt-4 p-3 bg-muted rounded-lg">
            <h4 className="font-semibold text-sm mb-2">AI Insights:</h4>
            <p className="text-sm text-muted-foreground">{lastSuggestions.reasoning}</p>
            {lastSuggestions.suggestions.improvements && (
              <div className="mt-2">
                <p className="text-xs font-medium">Suggestions:</p>
                <ul className="text-xs text-muted-foreground list-disc pl-4">
                  {lastSuggestions.suggestions.improvements.map((improvement: string, i: number) => (
                    <li key={i}>{improvement}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {statusMessage && (
          <div className="mt-4 p-3 bg-primary/10 border border-primary/20 rounded-lg">
            <p className="text-sm text-primary">{statusMessage}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
