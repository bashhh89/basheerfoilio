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
  const [activeTab, setActiveTab] = useState<'coverLetter' | 'blog' | 'page' | 'workspaceChat'>('coverLetter');
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [statusMessage, setStatusMessage] = useState<string>('');

  // Form states
  const [coverLetterData, setCoverLetterData] = useState({
    jobTitle: '',
    jobDescription: '',
    clientName: '',
    jobType: 'tech-lead',
    aiPrompt: ''
  });

  const [blogData, setBlogData] = useState({
    topic: '',
    audience: '',
    keywords: ''
  });

  // Workspace chat states
  const [workspaceChatData, setWorkspaceChatData] = useState({
    workspaceSlug: 'ahmad-portfolio',
    message: ''
  });

  const workspaceOptions = [
    { value: 'ahmad-portfolio', label: 'Professional Portfolio' },
    { value: 'blog-assistant', label: 'Blog Assistant' },
    { value: 'code-helper', label: 'Code Helper' },
    { value: 'client-support', label: 'Client Support' },
    { value: 'business-intel', label: 'Business Analytics' }
  ];
  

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

  const handleWorkspaceChat = async () => {
    setIsGenerating(true);
    setStatusMessage('Consulting workspace knowledge...');
    try {
      const response = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'workspaceChat',
          data: workspaceChatData
        })
      });

      const result = await response.json();
      if (result.success) {
        setResult(result.response);
        setStatusMessage('✅ Workspace response received!');
      } else {
        setStatusMessage('⚠️ Failed to get workspace response');
      }
    } catch (error) {
      console.error('Workspace chat error:', error);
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
          action: 'analyzeBlogIdeas',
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
      console.error('Blog ideas error:', error);
      setStatusMessage('⚠️ Connection error. Please try again.');
    } finally {
      setIsGenerating(false);
      setTimeout(() => setStatusMessage(''), 3000);
    }
  };