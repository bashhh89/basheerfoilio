"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { AICopilot } from "@/components/ai/copilot";
import { MessageCircle, Bot, Zap, Users, ArrowRight, CheckCircle2, Settings, Brain } from "lucide-react";

export default function AIChatbotDeveloperDemo() {
  const [formData, setFormData] = useState({
    businessType: "",
    chatbotPurpose: "",
    audience: "",
    currentCommunication: "",
    desiredFeatures: "",
    integration: "",
    tone: "professional",
    complexity: "medium",
    budget: "",
    timeline: ""
  });

  const [analysis, setAnalysis] = useState<any>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [activeDemo, setActiveDemo] = useState<'simple' | 'advanced' | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleAISuggestion = (suggestions: any) => {
    console.log('AI suggestions received:', suggestions);
  };

  const analyzeChatbotNeeds = async () => {
    setIsAnalyzing(true);
    try {
      const response = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'analyzeChatbot',
          data: formData
        })
      });
      
      const result = await response.json();
      if (result.success) {
        setAnalysis(result.analysis);
      } else {
        console.error('Analysis failed:', result.error);
        // Show fallback analysis
        setAnalysis({
          chatbotType: "Customer Service Assistant",
          complexity: "Medium",
          estimatedCost: "$3,000 - $8,000",
          timeline: "4-8 weeks",
          features: ["Natural language processing", "Multi-channel integration", "Knowledge base"],
          recommendations: "Based on your requirements, a custom chatbot solution would be ideal."
        });
      }
    } catch (error) {
      console.error('Error analyzing chatbot needs:', error);
      setAnalysis({
        chatbotType: "Custom Assistant",
        complexity: "Medium",
        estimatedCost: "$2,000 - $6,000",
        timeline: "3-6 weeks",
        features: ["AI-powered responses", "Easy integration", "Analytics dashboard"],
        recommendations: "A tailored chatbot solution designed for your specific use case."
      });
    }
    setIsAnalyzing(false);
  };

  const SimpleChatDemo = () => (
    <Card className="border-2 border-blue-500/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MessageCircle className="h-5 w-5" />
          Simple Customer Service Bot
        </CardTitle>
        <CardDescription>Basic FAQ and support automation</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="bg-gray-900 rounded-lg p-4 space-y-3 max-h-64 overflow-y-auto">
          <div className="flex items-start gap-2">
            <Bot className="h-4 w-4 mt-1 text-blue-400" />
            <div className="bg-blue-600 rounded-lg p-2 text-sm">
              Hi! I'm your customer service assistant. How can I help you today?
            </div>
          </div>
          <div className="flex items-start gap-2 justify-end">
            <div className="bg-gray-700 rounded-lg p-2 text-sm">
              What are your business hours?
            </div>
            <Users className="h-4 w-4 mt-1 text-gray-400" />
          </div>
          <div className="flex items-start gap-2">
            <Bot className="h-4 w-4 mt-1 text-blue-400" />
            <div className="bg-blue-600 rounded-lg p-2 text-sm">
              We're open Monday-Friday 9AM-6PM EST. You can also leave a message anytime and we'll get back to you within 24 hours!
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <Button variant="outline" size="sm">FAQ</Button>
          <Button variant="outline" size="sm">Hours</Button>
          <Button variant="outline" size="sm">Contact</Button>
          <Button variant="outline" size="sm">Support</Button>
        </div>
        <p className="text-xs text-muted-foreground">
          Perfect for handling 80% of common customer inquiries automatically
        </p>
      </CardContent>
    </Card>
  );

  const AdvancedChatDemo = () => (
    <Card className="border-2 border-purple-500/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Brain className="h-5 w-5" />
          Advanced AI Sales Assistant
        </CardTitle>
        <CardDescription>Intelligent lead qualification and product recommendations</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="bg-gray-900 rounded-lg p-4 space-y-3 max-h-64 overflow-y-auto">
          <div className="flex items-start gap-2">
            <Bot className="h-4 w-4 mt-1 text-purple-400" />
            <div className="bg-purple-600 rounded-lg p-2 text-sm">
              Welcome! I'd love to help you find the perfect solution. What business challenge are you looking to solve?
            </div>
          </div>
          <div className="flex items-start gap-2 justify-end">
            <div className="bg-gray-700 rounded-lg p-2 text-sm">
              We need to automate our customer support
            </div>
            <Users className="h-4 w-4 mt-1 text-gray-400" />
          </div>
          <div className="flex items-start gap-2">
            <Bot className="h-4 w-4 mt-1 text-purple-400" />
            <div className="bg-purple-600 rounded-lg p-2 text-sm">
              Great choice! How many support tickets do you handle monthly? This helps me recommend the right tier.
              <div className="mt-2 flex gap-2">
                <Button size="sm" variant="secondary" className="text-xs h-6">0-100</Button>
                <Button size="sm" variant="secondary" className="text-xs h-6">100-500</Button>
                <Button size="sm" variant="secondary" className="text-xs h-6">500+</Button>
              </div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2">
          <Badge variant="secondary" className="text-xs">Lead Scoring</Badge>
          <Badge variant="secondary" className="text-xs">CRM Integration</Badge>
          <Badge variant="secondary" className="text-xs">Analytics</Badge>
        </div>
        <p className="text-xs text-muted-foreground">
          AI-powered conversations that understand context and guide prospects through your sales funnel
        </p>
      </CardContent>
    </Card>
  );

  return (
    <div className="container py-12 md:py-16">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold tracking-tight mb-4">
            AI Chatbot Developer Demo
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-6">
            Experience how I build intelligent chatbots that transform customer interactions 
            into meaningful business outcomes.
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            <Badge variant="secondary">Natural Language Processing</Badge>
            <Badge variant="secondary">Multi-platform Integration</Badge>
            <Badge variant="secondary">Custom Training</Badge>
            <Badge variant="secondary">Analytics Dashboard</Badge>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Column: Client Requirements Form */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  Tell Me About Your Chatbot Needs
                </CardTitle>
                <CardDescription>
                  Let's design the perfect AI assistant for your business
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="businessType">Business Type</Label>
                    <Input
                      id="businessType"
                      name="businessType"
                      placeholder="e.g., E-commerce, SaaS, Healthcare"
                      value={formData.businessType}
                      onChange={handleChange}
                    />
                  </div>
                  <div>
                    <Label htmlFor="chatbotPurpose">Primary Purpose</Label>
                    <select
                      id="chatbotPurpose"
                      name="chatbotPurpose"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md"
                      value={formData.chatbotPurpose}
                      onChange={handleChange}
                    >
                      <option value="">Select purpose...</option>
                      <option value="customer-support">Customer Support</option>
                      <option value="lead-generation">Lead Generation</option>
                      <option value="sales-assistant">Sales Assistant</option>
                      <option value="booking">Appointment Booking</option>
                      <option value="faq">FAQ Automation</option>
                      <option value="internal-hr">Internal HR Assistant</option>
                    </select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="audience">Target Audience</Label>
                  <Input
                    id="audience"
                    name="audience"
                    placeholder="Who will interact with your chatbot?"
                    value={formData.audience}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <Label htmlFor="currentCommunication">Current Communication Challenges</Label>
                  <Textarea
                    id="currentCommunication"
                    name="currentCommunication"
                    placeholder="What communication problems are you trying to solve?"
                    value={formData.currentCommunication}
                    onChange={handleChange}
                    rows={3}
                  />
                </div>

                <div>
                  <Label htmlFor="desiredFeatures">Desired Features</Label>
                  <Textarea
                    id="desiredFeatures"
                    name="desiredFeatures"
                    placeholder="What specific capabilities do you want?"
                    value={formData.desiredFeatures}
                    onChange={handleChange}
                    rows={3}
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="tone">Conversation Tone</Label>
                    <select
                      id="tone"
                      name="tone"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md"
                      value={formData.tone}
                      onChange={handleChange}
                    >
                      <option value="professional">Professional</option>
                      <option value="friendly">Friendly & Casual</option>
                      <option value="formal">Formal</option>
                      <option value="playful">Playful</option>
                    </select>
                  </div>
                  <div>
                    <Label htmlFor="integration">Integration Needs</Label>
                    <Input
                      id="integration"
                      name="integration"
                      placeholder="CRM, Website, Slack, etc."
                      value={formData.integration}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="budget">Budget Range</Label>
                    <select
                      id="budget"
                      name="budget"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md"
                      value={formData.budget}
                      onChange={handleChange}
                    >
                      <option value="">Select budget...</option>
                      <option value="under-2k">Under $2,000</option>
                      <option value="2k-5k">$2,000 - $5,000</option>
                      <option value="5k-10k">$5,000 - $10,000</option>
                      <option value="10k-plus">$10,000+</option>
                    </select>
                  </div>
                  <div>
                    <Label htmlFor="timeline">Timeline</Label>
                    <select
                      id="timeline"
                      name="timeline"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md"
                      value={formData.timeline}
                      onChange={handleChange}
                    >
                      <option value="">Select timeline...</option>
                      <option value="asap">ASAP (Rush job)</option>
                      <option value="1-month">Within 1 month</option>
                      <option value="1-3-months">1-3 months</option>
                      <option value="3-plus-months">3+ months</option>
                    </select>
                  </div>
                </div>

                <Button
                  onClick={analyzeChatbotNeeds}
                  disabled={isAnalyzing}
                  className="w-full"
                  size="lg"
                >
                  {isAnalyzing ? (
                    <>
                      <Zap className="mr-2 h-4 w-4 animate-spin" />
                      Analyzing Your Needs...
                    </>
                  ) : (
                    <>
                      <Brain className="mr-2 h-4 w-4" />
                      Get My Chatbot Recommendation
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            {/* Analysis Results */}
            {analysis && (
              <Card className="border-green-500/20 bg-green-500/5">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-green-600">
                    <CheckCircle2 className="h-5 w-5" />
                    Your Chatbot Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-medium mb-2">Recommended Solution</h4>
                      <p className="text-sm text-muted-foreground">{analysis.chatbotType}</p>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">Complexity Level</h4>
                      <Badge variant="secondary">{analysis.complexity}</Badge>
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-medium mb-2">Estimated Investment</h4>
                      <p className="text-sm text-muted-foreground">{analysis.estimatedCost}</p>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">Timeline</h4>
                      <p className="text-sm text-muted-foreground">{analysis.timeline}</p>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Key Features</h4>
                    <div className="flex flex-wrap gap-1">
                      {analysis.features?.map((feature: string, i: number) => (
                        <Badge key={i} variant="outline" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Recommendations</h4>
                    <p className="text-sm text-muted-foreground">{analysis.recommendations}</p>
                  </div>
                  <Button className="w-full" size="lg">
                    Let's Build This Together
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Right Column: AI Copilot + Live Demos */}
          <div className="space-y-6">
            <AICopilot
              formType="chatbot"
              formData={formData}
              onSuggestion={handleAISuggestion}
            />

            {/* Interactive Demos */}
            <Card>
              <CardHeader>
                <CardTitle>Try These Live Demos</CardTitle>
                <CardDescription>
                  Click to interact with different chatbot styles
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4">
                  <Button
                    variant={activeDemo === 'simple' ? 'default' : 'outline'}
                    onClick={() => setActiveDemo(activeDemo === 'simple' ? null : 'simple')}
                    className="justify-start h-auto p-4"
                  >
                    <div className="text-left">
                      <div className="font-medium">Simple Support Bot</div>
                      <div className="text-sm text-muted-foreground">FAQ automation and basic support</div>
                    </div>
                  </Button>
                  
                  <Button
                    variant={activeDemo === 'advanced' ? 'default' : 'outline'}
                    onClick={() => setActiveDemo(activeDemo === 'advanced' ? null : 'advanced')}
                    className="justify-start h-auto p-4"
                  >
                    <div className="text-left">
                      <div className="font-medium">Advanced Sales Assistant</div>
                      <div className="text-sm text-muted-foreground">Lead qualification and product recommendations</div>
                    </div>
                  </Button>
                </div>

                {activeDemo === 'simple' && <SimpleChatDemo />}
                {activeDemo === 'advanced' && <AdvancedChatDemo />}
              </CardContent>
            </Card>

            {/* Call to Action */}
            <Card className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 border-blue-500/20">
              <CardHeader>
                <CardTitle>Ready to Transform Your Customer Experience?</CardTitle>
                <CardDescription>
                  Let's discuss how a custom AI chatbot can boost your business efficiency and customer satisfaction.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button className="flex-1">
                    Schedule Free Consultation
                  </Button>
                  <Button variant="outline" className="flex-1">
                    View More Demos
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
