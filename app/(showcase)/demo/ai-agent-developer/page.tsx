"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { AICopilot } from "@/components/ai/copilot";
import { Brain, Network, Workflow, Users, ArrowRight, CheckCircle2, Settings, Zap, GitBranch, Database } from "lucide-react";

export default function AIAgentDeveloperDemo() {
  const [formData, setFormData] = useState({
    businessType: "",
    agentPurpose: "",
    workflow: "",
    dataSource: "",
    decisionMaking: "",
    integration: "",
    autonomyLevel: "supervised",
    complexity: "medium",
    budget: "",
    timeline: ""
  });

  const [analysis, setAnalysis] = useState<any>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [activeDemo, setActiveDemo] = useState<'research' | 'sales' | 'support' | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleAISuggestion = (suggestions: any) => {
    console.log('AI suggestions received:', suggestions);
  };

  const analyzeAgentNeeds = async () => {
    setIsAnalyzing(true);
    try {
      const response = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'analyzeAgent',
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
          agentType: "Multi-Task AI Agent",
          complexity: "Medium",
          estimatedCost: "$5,000 - $15,000",
          timeline: "6-12 weeks",
          capabilities: ["Task automation", "Decision making", "Data processing", "API integration"],
          recommendations: "Based on your requirements, a custom AI agent solution would be ideal."
        });
      }
    } catch (error) {
      console.error('Error analyzing agent needs:', error);
      setAnalysis({
        agentType: "Custom AI Agent",
        complexity: "Medium",
        estimatedCost: "$4,000 - $12,000",
        timeline: "4-10 weeks",
        capabilities: ["Intelligent automation", "Multi-step workflows", "Data analysis", "Integration"],
        recommendations: "A tailored AI agent solution designed for your specific workflow needs."
      });
    }
    setIsAnalyzing(false);
  };

  const ResearchAgentDemo = () => (
    <Card className="border-2 border-blue-500/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Brain className="h-5 w-5" />
          Research & Analysis Agent
        </CardTitle>
        <CardDescription>Autonomous market research and competitive analysis</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="bg-gray-900 rounded-lg p-4 space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-blue-400 font-medium">Research Agent Status</span>
            <Badge variant="secondary" className="text-green-400 bg-green-400/10">Active</Badge>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm">
              <CheckCircle2 className="h-4 w-4 text-green-400" />
              <span>Collected 47 competitor profiles</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <CheckCircle2 className="h-4 w-4 text-green-400" />
              <span>Analyzed pricing strategies across 12 markets</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Zap className="h-4 w-4 text-yellow-400 animate-pulse" />
              <span>Currently: Monitoring social media sentiment</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Database className="h-4 w-4 text-blue-400" />
              <span>Next: Generate market trend report</span>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <Badge variant="outline" className="text-xs">Web Scraping</Badge>
          <Badge variant="outline" className="text-xs">Data Analysis</Badge>
          <Badge variant="outline" className="text-xs">Report Generation</Badge>
          <Badge variant="outline" className="text-xs">Trend Detection</Badge>
        </div>
        <p className="text-xs text-muted-foreground">
          Continuously gathers and analyzes market data to keep your business strategy ahead of competitors
        </p>
      </CardContent>
    </Card>
  );

  const SalesAgentDemo = () => (
    <Card className="border-2 border-green-500/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Network className="h-5 w-5" />
          Sales Automation Agent
        </CardTitle>
        <CardDescription>End-to-end lead qualification and nurturing</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="bg-gray-900 rounded-lg p-4 space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-green-400 font-medium">Sales Pipeline</span>
            <Badge variant="secondary" className="text-green-400 bg-green-400/10">Processing</Badge>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm">
              <CheckCircle2 className="h-4 w-4 text-green-400" />
              <span>Qualified 15 leads from LinkedIn</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Zap className="h-4 w-4 text-yellow-400 animate-pulse" />
              <span>Sending personalized follow-up emails (3/8)</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <GitBranch className="h-4 w-4 text-blue-400" />
              <span>Scheduled: Demo calls for 4 prospects</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Brain className="h-4 w-4 text-purple-400" />
              <span>Learning: Optimizing email response rates</span>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2">
          <Badge variant="outline" className="text-xs">Lead Scoring</Badge>
          <Badge variant="outline" className="text-xs">Email Automation</Badge>
          <Badge variant="outline" className="text-xs">CRM Integration</Badge>
        </div>
        <p className="text-xs text-muted-foreground">
          Handles your entire sales funnel from lead discovery to booking qualified meetings
        </p>
      </CardContent>
    </Card>
  );

  const SupportAgentDemo = () => (
    <Card className="border-2 border-purple-500/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Users className="h-5 w-5" />
          Customer Success Agent
        </CardTitle>
        <CardDescription>Proactive customer health monitoring and intervention</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="bg-gray-900 rounded-lg p-4 space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-purple-400 font-medium">Customer Health Monitor</span>
            <Badge variant="secondary" className="text-red-400 bg-red-400/10">Alert</Badge>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm">
              <CheckCircle2 className="h-4 w-4 text-green-400" />
              <span>Monitored 234 customer accounts</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Zap className="h-4 w-4 text-red-400 animate-pulse" />
              <span>Alert: 3 accounts showing churn risk</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Network className="h-4 w-4 text-blue-400" />
              <span>Triggered: Proactive outreach campaigns</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Brain className="h-4 w-4 text-purple-400" />
              <span>Generated: Personalized retention offers</span>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2">
          <Badge variant="outline" className="text-xs">Churn Prevention</Badge>
          <Badge variant="outline" className="text-xs">Health Scoring</Badge>
          <Badge variant="outline" className="text-xs">Automated Outreach</Badge>
        </div>
        <p className="text-xs text-muted-foreground">
          Continuously monitors customer behavior and takes action to prevent churn before it happens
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
            AI Agent Developer Demo
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-6">
            See how I build autonomous AI agents that think, decide, and act independently 
            to transform your business operations.
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            <Badge variant="secondary">Multi-Agent Systems</Badge>
            <Badge variant="secondary">Autonomous Decision Making</Badge>
            <Badge variant="secondary">Workflow Orchestration</Badge>
            <Badge variant="secondary">Real-time Learning</Badge>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Column: Client Requirements Form */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  Design Your AI Agent
                </CardTitle>
                <CardDescription>
                  Let's create an intelligent agent tailored to your specific workflow
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="businessType">Business Type</Label>
                    <Input
                      id="businessType"
                      name="businessType"
                      placeholder="e.g., SaaS, E-commerce, Consulting"
                      value={formData.businessType}
                      onChange={handleChange}
                    />
                  </div>
                  <div>
                    <Label htmlFor="agentPurpose">Agent Primary Function</Label>
                    <select
                      id="agentPurpose"
                      name="agentPurpose"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md"
                      value={formData.agentPurpose}
                      onChange={handleChange}
                    >
                      <option value="">Select function...</option>
                      <option value="sales-automation">Sales Automation</option>
                      <option value="customer-success">Customer Success</option>
                      <option value="research-analysis">Research & Analysis</option>
                      <option value="content-management">Content Management</option>
                      <option value="data-processing">Data Processing</option>
                      <option value="workflow-orchestration">Workflow Orchestration</option>
                    </select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="workflow">Current Workflow Description</Label>
                  <Textarea
                    id="workflow"
                    name="workflow"
                    placeholder="Describe the current process you want to automate..."
                    value={formData.workflow}
                    onChange={handleChange}
                    rows={3}
                  />
                </div>

                <div>
                  <Label htmlFor="dataSource">Data Sources & Systems</Label>
                  <Textarea
                    id="dataSource"
                    name="dataSource"
                    placeholder="What systems, databases, or APIs will the agent need to access?"
                    value={formData.dataSource}
                    onChange={handleChange}
                    rows={3}
                  />
                </div>

                <div>
                  <Label htmlFor="decisionMaking">Decision-Making Requirements</Label>
                  <Textarea
                    id="decisionMaking"
                    name="decisionMaking"
                    placeholder="What types of decisions should the agent make autonomously?"
                    value={formData.decisionMaking}
                    onChange={handleChange}
                    rows={3}
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="autonomyLevel">Autonomy Level</Label>
                    <select
                      id="autonomyLevel"
                      name="autonomyLevel"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md"
                      value={formData.autonomyLevel}
                      onChange={handleChange}
                    >
                      <option value="supervised">Supervised (Human approval)</option>
                      <option value="semi-autonomous">Semi-Autonomous (Key decisions only)</option>
                      <option value="fully-autonomous">Fully Autonomous (Self-managing)</option>
                    </select>
                  </div>
                  <div>
                    <Label htmlFor="integration">Integration Requirements</Label>
                    <Input
                      id="integration"
                      name="integration"
                      placeholder="CRM, Database, APIs, etc."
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
                      <option value="under-5k">Under $5,000</option>
                      <option value="5k-15k">$5,000 - $15,000</option>
                      <option value="15k-30k">$15,000 - $30,000</option>
                      <option value="30k-plus">$30,000+</option>
                    </select>
                  </div>
                  <div>
                    <Label htmlFor="timeline">Development Timeline</Label>
                    <select
                      id="timeline"
                      name="timeline"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md"
                      value={formData.timeline}
                      onChange={handleChange}
                    >
                      <option value="">Select timeline...</option>
                      <option value="asap">ASAP (Rush job)</option>
                      <option value="1-3-months">1-3 months</option>
                      <option value="3-6-months">3-6 months</option>
                      <option value="6-plus-months">6+ months</option>
                    </select>
                  </div>
                </div>

                <Button
                  onClick={analyzeAgentNeeds}
                  disabled={isAnalyzing}
                  className="w-full"
                  size="lg"
                >
                  {isAnalyzing ? (
                    <>
                      <Zap className="mr-2 h-4 w-4 animate-spin" />
                      Analyzing Agent Requirements...
                    </>
                  ) : (
                    <>
                      <Brain className="mr-2 h-4 w-4" />
                      Design My AI Agent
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
                    Your AI Agent Blueprint
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-medium mb-2">Recommended Agent Type</h4>
                      <p className="text-sm text-muted-foreground">{analysis.agentType}</p>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">Complexity Level</h4>
                      <Badge variant="secondary">{analysis.complexity}</Badge>
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-medium mb-2">Development Investment</h4>
                      <p className="text-sm text-muted-foreground">{analysis.estimatedCost}</p>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">Timeline</h4>
                      <p className="text-sm text-muted-foreground">{analysis.timeline}</p>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Core Capabilities</h4>
                    <div className="flex flex-wrap gap-1">
                      {analysis.capabilities?.map((capability: string, i: number) => (
                        <Badge key={i} variant="outline" className="text-xs">
                          {capability}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Strategic Recommendations</h4>
                    <p className="text-sm text-muted-foreground">{analysis.recommendations}</p>
                  </div>
                  <Button className="w-full" size="lg">
                    Let's Build This Agent
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Right Column: AI Copilot + Live Demos */}
          <div className="space-y-6">
            <AICopilot
              formType="agent"
              formData={formData}
              onSuggestion={handleAISuggestion}
            />

            {/* Interactive Demos */}
            <Card>
              <CardHeader>
                <CardTitle>Watch AI Agents in Action</CardTitle>
                <CardDescription>
                  Click to see different agent types working autonomously
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4">
                  <Button
                    variant={activeDemo === 'research' ? 'default' : 'outline'}
                    onClick={() => setActiveDemo(activeDemo === 'research' ? null : 'research')}
                    className="justify-start h-auto p-4"
                  >
                    <div className="text-left">
                      <div className="font-medium">Research Agent</div>
                      <div className="text-sm text-muted-foreground">Autonomous market research and analysis</div>
                    </div>
                  </Button>
                  
                  <Button
                    variant={activeDemo === 'sales' ? 'default' : 'outline'}
                    onClick={() => setActiveDemo(activeDemo === 'sales' ? null : 'sales')}
                    className="justify-start h-auto p-4"
                  >
                    <div className="text-left">
                      <div className="font-medium">Sales Agent</div>
                      <div className="text-sm text-muted-foreground">End-to-end sales process automation</div>
                    </div>
                  </Button>

                  <Button
                    variant={activeDemo === 'support' ? 'default' : 'outline'}
                    onClick={() => setActiveDemo(activeDemo === 'support' ? null : 'support')}
                    className="justify-start h-auto p-4"
                  >
                    <div className="text-left">
                      <div className="font-medium">Customer Success Agent</div>
                      <div className="text-sm text-muted-foreground">Proactive customer health monitoring</div>
                    </div>
                  </Button>
                </div>

                {activeDemo === 'research' && <ResearchAgentDemo />}
                {activeDemo === 'sales' && <SalesAgentDemo />}
                {activeDemo === 'support' && <SupportAgentDemo />}
              </CardContent>
            </Card>

            {/* Call to Action */}
            <Card className="bg-gradient-to-br from-purple-500/10 to-blue-500/10 border-purple-500/20">
              <CardHeader>
                <CardTitle>Ready for Autonomous AI?</CardTitle>
                <CardDescription>
                  Let's discuss how AI agents can work 24/7 to grow your business while you focus on strategy.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button className="flex-1">
                    Schedule Strategy Session
                  </Button>
                  <Button variant="outline" className="flex-1">
                    View Agent Portfolio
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
