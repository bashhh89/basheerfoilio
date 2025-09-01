"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { AICopilot } from "@/components/ai/copilot";
import { Zap, Clock, TrendingUp, CheckCircle2, ArrowRight } from "lucide-react";

export default function AIAutomationExpertDemo() {
  const [formData, setFormData] = useState({
    businessType: "",
    currentProcesses: "",
    timeSpent: "",
    painPoints: "",
    tools: "",
    goals: "",
    budget: "",
    timeline: ""
  });

  const [analysis, setAnalysis] = useState<any>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleAISuggestion = (suggestions: any) => {
    // AI suggestions are applied automatically by the copilot
    console.log('AI suggestions received:', suggestions);
  };

  const analyzeAutomationOpportunity = async () => {
    setIsAnalyzing(true);
    try {
      const response = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'analyzeAutomation',
          data: formData
        })
      });
      
      const result = await response.json();
      if (result.success) {
        setAnalysis(result.analysis);
      }
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="container py-12 md:py-24">
      <div className="mx-auto max-w-6xl">
        {/* Hero Section */}
        <div className="mb-12 text-center">
          <Badge className="mb-4" variant="outline">
            <Zap className="mr-2 h-4 w-4" />
            AI Automation Expert Demo
          </Badge>
          <h1 className="text-4xl font-bold tracking-tight mb-4">
            Discover Your <span className="text-primary">Automation Potential</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Experience how I help businesses identify and implement AI automation opportunities. 
            This interactive demo showcases the same process I use with clients to transform manual workflows into intelligent, automated systems.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Benefits Cards */}
          <Card>
            <CardHeader>
              <Clock className="h-8 w-8 text-primary mb-2" />
              <CardTitle className="text-lg">Save 70% Time</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Automate repetitive tasks and free up your team for strategic work.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <TrendingUp className="h-8 w-8 text-primary mb-2" />
              <CardTitle className="text-lg">Increase Accuracy</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Eliminate human errors and ensure consistent, reliable processes.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CheckCircle2 className="h-8 w-8 text-primary mb-2" />
              <CardTitle className="text-lg">Scale Operations</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Handle 10x more volume without proportional increase in resources.
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Assessment Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>AI Automation Opportunity Assessment</CardTitle>
                <CardDescription>
                  Tell me about your business processes and I'll identify automation opportunities
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="businessType">Business Type</Label>
                    <Input
                      id="businessType"
                      name="businessType"
                      value={formData.businessType}
                      onChange={handleChange}
                      placeholder="e.g., E-commerce, SaaS, Consulting"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="timeSpent">Hours/Week on Manual Tasks</Label>
                    <select
                      id="timeSpent"
                      name="timeSpent"
                      value={formData.timeSpent}
                      onChange={handleChange}
                      className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm"
                    >
                      <option value="">Select hours</option>
                      <option value="5-10">5-10 hours</option>
                      <option value="10-20">10-20 hours</option>
                      <option value="20-40">20-40 hours</option>
                      <option value="40+">40+ hours</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="currentProcesses">Current Manual Processes</Label>
                  <Textarea
                    id="currentProcesses"
                    name="currentProcesses"
                    value={formData.currentProcesses}
                    onChange={handleChange}
                    placeholder="Describe your repetitive tasks: data entry, email responses, report generation, customer support, etc."
                    rows={3}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="painPoints">Biggest Pain Points</Label>
                  <Textarea
                    id="painPoints"
                    name="painPoints"
                    value={formData.painPoints}
                    onChange={handleChange}
                    placeholder="What's frustrating about your current workflow? Where do bottlenecks occur?"
                    rows={3}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="tools">Current Tools</Label>
                    <Input
                      id="tools"
                      name="tools"
                      value={formData.tools}
                      onChange={handleChange}
                      placeholder="Slack, Gmail, Shopify, CRM, etc."
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="budget">Automation Budget</Label>
                    <select
                      id="budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm"
                    >
                      <option value="">Select range</option>
                      <option value="under-1k">Under $1,000</option>
                      <option value="1k-5k">$1,000 - $5,000</option>
                      <option value="5k-15k">$5,000 - $15,000</option>
                      <option value="15k+">$15,000+</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="goals">Automation Goals</Label>
                  <Textarea
                    id="goals"
                    name="goals"
                    value={formData.goals}
                    onChange={handleChange}
                    placeholder="What do you want to achieve? Save time, reduce errors, improve customer experience, scale operations?"
                    rows={2}
                  />
                </div>

                <Button 
                  onClick={analyzeAutomationOpportunity}
                  disabled={isAnalyzing || !formData.businessType || !formData.currentProcesses}
                  className="w-full"
                  size="lg"
                >
                  {isAnalyzing ? "Analyzing..." : "Get My AI Automation Strategy"}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>

            {/* Analysis Results */}
            {analysis && (
              <Card className="mt-8">
                <CardHeader>
                  <CardTitle className="text-green-600">🎯 Your Automation Opportunities</CardTitle>
                  <CardDescription>AI-powered analysis of your automation potential</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* This would be populated by the AI analysis */}
                  <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                    <h4 className="font-semibold text-green-800 mb-2">Priority Recommendations</h4>
                    <p className="text-green-700 text-sm">
                      Based on your input, I've identified 3-5 high-impact automation opportunities specific to your business.
                    </p>
                  </div>
                  
                  <div className="space-y-2">
                    <h4 className="font-semibold">Next Steps</h4>
                    <p className="text-sm text-muted-foreground">
                      This analysis represents the first phase of my automation consulting process. 
                      In a real project, I would provide detailed implementation plans, ROI calculations, 
                      and technical specifications.
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* AI Copilot Sidebar */}
          <div className="lg:col-span-1">
            <AICopilot
              formType="automation-assessment"
              formData={formData}
              onSuggestion={handleAISuggestion}
              className="sticky top-6"
            />
            
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="text-lg">Why This Demo?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  This interactive form demonstrates how I help clients discover automation opportunities they didn't know existed.
                </p>
                <p className="text-sm text-muted-foreground">
                  The AI assistant you see here is powered by the same technology I use to build custom automation solutions for businesses.
                </p>
                <Badge variant="outline" className="text-xs">
                  Real AI • Real Analysis • Real Results
                </Badge>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <Card className="p-8 bg-gradient-to-r from-primary/5 to-primary/10 border-primary/20">
            <h3 className="text-2xl font-bold mb-4">Ready to Automate Your Business?</h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              This demo shows just a glimpse of how I help businesses identify and implement AI automation. 
              Let's discuss your specific needs and create a custom automation strategy.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg">
                Schedule Consultation
              </Button>
              <Button variant="outline" size="lg">
                View More Demos
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
