"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Bot, FileText, MessageSquare, Briefcase, TrendingUp, Zap, Copy, CheckCircle2 } from "lucide-react";

interface DashboardAIProps {
  className?: string;
}

export function DashboardAI({ className }: DashboardAIProps) {
  const [activeTab, setActiveTab] = useState<'coverLetter' | 'blog' | 'page'>('coverLetter');
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [statusMessage, setStatusMessage] = useState<string>('');

  // Form states
  const [coverLetterData, setCoverLetterData] = useState({
    jobTitle: '',
    jobDescription: '',
    clientName: '',
    jobType: 'tech-lead'
  });

  const [blogData, setBlogData] = useState({
    topic: '',
    audience: '',
    keywords: ''
  });

  const [pageData, setPageData] = useState({
    pageType: '',
    topic: '',
    purpose: ''
  });

  const generateCoverLetter = async () => {
    setIsGenerating(true);
    setStatusMessage('Crafting your cover letter...');
    try {
      const response = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'generateCoverLetter',
          data: coverLetterData
        })
      });

      const result = await response.json();
      if (result.success) {
        setResult(result.coverLetter);
        setStatusMessage('✅ Cover letter generated!');
      } else {
        setStatusMessage('⚠️ Generation failed. Please try again.');
      }
    } catch (error) {
      console.error('Error generating cover letter:', error);
      setStatusMessage('⚠️ Connection error. Please try again.');
    } finally {
      setIsGenerating(false);
      setTimeout(() => setStatusMessage(''), 3000);
    }
  };

  const generateBlogIdeas = async () => {
    setIsGenerating(true);
    setStatusMessage('Generating innovative blog concepts...');
    try {
      const response = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'generateBlogIdeas',
          data: blogData
        })
      });

      const result = await response.json();
      if (result.success) {
        setResult(result.ideas);
        setStatusMessage('✅ Blog ideas generated!');
      } else {
        setStatusMessage('⚠️ Failed to generate ideas. Please try again.');
      }
    } catch (error) {
      console.error('Error generating blog ideas:', error);
      setStatusMessage('⚠️ Connection error. Please check your network.');
    } finally {
      setIsGenerating(false);
      setTimeout(() => setStatusMessage(''), 3000);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setStatusMessage('✅ Copied to clipboard!');
    setTimeout(() => setStatusMessage(''), 2000);
  };

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Header */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bot className="h-5 w-5 text-blue-500" />
            Ahmad's AI Dashboard Assistant
          </CardTitle>
          <CardDescription>
            Your intelligent co-pilot for creating cover letters, content, and managing your portfolio
          </CardDescription>
        </CardHeader>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>
            Common tasks to boost your Upwork success
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <Button
              variant="outline"
              className="h-auto p-4 flex flex-col items-center gap-2"
              onClick={() => setActiveTab('coverLetter')}
            >
              <Briefcase className="h-5 w-5" />
              <span className="text-xs">Cover Letters</span>
            </Button>
            <Button
              variant="outline"
              className="h-auto p-4 flex flex-col items-center gap-2"
              onClick={() => setActiveTab('blog')}
            >
              <FileText className="h-5 w-5" />
              <span className="text-xs">Blog Ideas</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Tab Navigation */}
      <div className="flex gap-2">
        <Button
          variant={activeTab === 'coverLetter' ? 'default' : 'outline'}
          onClick={() => setActiveTab('coverLetter')}
        >
          Cover Letter
        </Button>
        <Button
          variant={activeTab === 'blog' ? 'default' : 'outline'}
          onClick={() => setActiveTab('blog')}
        >
          Blog Ideas
        </Button>
      </div>

      {/* Status Message */}
      {statusMessage && (
        <div className="p-3 bg-blue-50 border-l-4 border-blue-500 text-blue-700 text-sm">
          {statusMessage}
        </div>
      )}

      {/* Content Areas */}
      {activeTab === 'coverLetter' && (
        <div className="grid gap-4 md:grid-cols-2">
          {/* Cover Letter Form */}
          <Card>
            <CardHeader>
              <CardTitle>Cover Letter Generator</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Form inputs */}
            </CardContent>
          </Card>
          
          {/* Results Preview */}
          {result && (
            <Card>
              <CardHeader>
                <CardTitle>Generated Cover Letter</CardTitle>
              </CardHeader>
              <CardContent>
                <pre className="whitespace-pre-wrap">{result}</pre>
              </CardContent>
            </Card>
          )}
        </div>
      )}

      {activeTab === 'blog' && (
        <div className="grid gap-4 md:grid-cols-2">
          {/* Blog Ideas Form */}
          <Card>
            <CardHeader>
              <CardTitle>Blog Idea Generator</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Form inputs */}
            </CardContent>
          </Card>
          
          {/* Results Preview */}
          {result && (
            <Card>
              <CardHeader>
                <CardTitle>Generated Ideas</CardTitle>
              </CardHeader>
              <CardContent>
                {/* Display blog ideas */}
              </CardContent>
            </Card>
          )}
        </div>
      )}
    </div>
  );
}
