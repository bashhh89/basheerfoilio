"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ContentGenerator } from "@/components/ai/content-generator";
import { ContentAPI } from "@/lib/content-store";
import { useState } from "react";
import { 
  Lightbulb, 
  FileText, 
  Layout, 
  FileCode, 
  Sparkles,
  ArrowRight,
  CheckCircle
} from "lucide-react";

export default function AIContentCreatorDemo() {
  const [selectedType, setSelectedType] = useState<'blog' | 'page' | 'project' | null>(null);
  const [createdContent, setCreatedContent] = useState<any>(null);

  const handleSave = (content: any) => {
    // In a real implementation, this would save to a database
    // For demo purposes, we'll just show it in the UI
    setCreatedContent(content);
  };

  const resetDemo = () => {
    setSelectedType(null);
    setCreatedContent(null);
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="text-center">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
          AI Content Creator Demo
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Experience how I can help you create high-quality content in seconds using AI assistance.
        </p>
      </div>

      {/* Features Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="hover:bg-muted/50 transition-colors cursor-pointer" onClick={() => setSelectedType('blog')}>
          <CardContent className="p-6 flex flex-col items-center text-center gap-3">
            <FileText className="h-10 w-10 text-blue-500" />
            <h3 className="font-semibold">Blog Posts</h3>
            <p className="text-sm text-muted-foreground">
              Generate engaging blog content with SEO optimization
            </p>
          </CardContent>
        </Card>

        <Card className="hover:bg-muted/50 transition-colors cursor-pointer" onClick={() => setSelectedType('page')}>
          <CardContent className="p-6 flex flex-col items-center text-center gap-3">
            <Layout className="h-10 w-10 text-green-500" />
            <h3 className="font-semibold">Web Pages</h3>
            <p className="text-sm text-muted-foreground">
              Create professional website pages with conversion-focused content
            </p>
          </CardContent>
        </Card>

        <Card className="hover:bg-muted/50 transition-colors cursor-pointer" onClick={() => setSelectedType('project')}>
          <CardContent className="p-6 flex flex-col items-center text-center gap-3">
            <FileCode className="h-10 w-10 text-purple-500" />
            <h3 className="font-semibold">Project Descriptions</h3>
            <p className="text-sm text-muted-foreground">
              Generate detailed project documentation and feature descriptions
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Demo Area */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-yellow-500" />
            Interactive Demo
          </CardTitle>
          <CardDescription>
            Try the AI content creation workflow yourself
          </CardDescription>
        </CardHeader>
        <CardContent>
          {createdContent ? (
            <div className="space-y-6">
              <div className="bg-muted p-4 rounded-lg">
                <h3 className="font-semibold text-lg mb-2">{createdContent.title}</h3>
                <p className="text-muted-foreground">{createdContent.shortDescription}</p>
                <div className="mt-4 p-4 bg-background rounded border">
                  <pre className="whitespace-pre-wrap text-sm">{createdContent.content}</pre>
                </div>
              </div>
              <div className="flex gap-2">
                <Button onClick={resetDemo}>
                  Create Another
                </Button>
                <Button variant="outline">
                  Export Content
                </Button>
              </div>
            </div>
          ) : selectedType ? (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="font-medium capitalize">Create New {selectedType}</h3>
                <Button variant="ghost" size="sm" onClick={() => setSelectedType(null)}>
                  Change Type
                </Button>
              </div>
              <ContentGenerator 
                type={selectedType} 
                onSave={handleSave}
              />
            </div>
          ) : (
            <div className="text-center py-12">
              <Lightbulb className="h-12 w-12 text-yellow-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Choose Content Type</h3>
              <p className="text-muted-foreground mb-6">
                Select what type of content you'd like to create to start the demo
              </p>
              <div className="flex justify-center gap-4">
                <Button onClick={() => setSelectedType('blog')} variant="outline">
                  <FileText className="h-4 w-4 mr-2" />
                  Blog Post
                </Button>
                <Button onClick={() => setSelectedType('page')} variant="outline">
                  <Layout className="h-4 w-4 mr-2" />
                  Web Page
                </Button>
                <Button onClick={() => setSelectedType('project')} variant="outline">
                  <FileCode className="h-4 w-4 mr-2" />
                  Project
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* How It Works */}
      <Card>
        <CardHeader>
          <CardTitle>How It Works</CardTitle>
          <CardDescription>
            My AI-powered content creation process
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                <span className="text-primary font-bold">1</span>
              </div>
              <h4 className="font-medium mb-1">Topic Input</h4>
              <p className="text-sm text-muted-foreground">
                Provide a topic or theme for your content
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                <span className="text-primary font-bold">2</span>
              </div>
              <h4 className="font-medium mb-1">AI Ideas</h4>
              <p className="text-sm text-muted-foreground">
                Get multiple AI-generated content ideas
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                <span className="text-primary font-bold">3</span>
              </div>
              <h4 className="font-medium mb-1">Auto-Generate</h4>
              <p className="text-sm text-muted-foreground">
                Select an idea and let AI create full content
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                <span className="text-primary font-bold">4</span>
              </div>
              <h4 className="font-medium mb-1">Review & Publish</h4>
              <p className="text-sm text-muted-foreground">
                Edit and publish your content in seconds
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Benefits */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardContent className="p-6">
            <h3 className="font-semibold mb-3">Benefits for Clients</h3>
            <ul className="space-y-2">
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                <span>Save 80% of content creation time</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                <span>Consistently high-quality output</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                <span>SEO-optimized content generation</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                <span>Multiple content types supported</span>
              </li>
            </ul>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <h3 className="font-semibold mb-3">Why Hire Me?</h3>
            <ul className="space-y-2">
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                <span>Expertise in AI-powered workflows</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                <span>Full-stack development capabilities</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                <span>Custom AI solutions for your business</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                <span>Ongoing support and maintenance</span>
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}