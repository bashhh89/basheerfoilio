import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  FileText, 
  Layout, 
  FileCode, 
  Sparkles,
  ArrowRight,
  PlayCircle,
  Users,
  Zap,
  Brain,
  Code
} from "lucide-react";

export default function DemosPage() {
  const demos = [
    {
      id: "ai-content-creator",
      title: "AI Content Creator",
      description: "Experience how I can help you create high-quality content in seconds using AI assistance.",
      icon: <Sparkles className="h-8 w-8 text-yellow-500" />,
      category: "AI Tools"
    },
    {
      id: "ai-agent-developer",
      title: "AI Agent Developer",
      description: "See how I build custom AI agents that can automate complex business processes.",
      icon: <Brain className="h-8 w-8 text-blue-500" />,
      category: "AI Solutions"
    },
    {
      id: "ai-automation-expert",
      title: "AI Automation Expert",
      description: "Discover how I eliminate manual work with intelligent automation systems.",
      icon: <Zap className="h-8 w-8 text-green-500" />,
      category: "Process Automation"
    },
    {
      id: "ai-chatbot-developer",
      title: "AI Chatbot Developer",
      description: "Experience custom chatbots that understand your business and help your customers.",
      icon: <Users className="h-8 w-8 text-purple-500" />,
      category: "Customer Solutions"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="container py-12">
        <div className="max-w-4xl mx-auto space-y-12">
          {/* Header */}
          <div className="text-center space-y-4">
            <h1 className="text-4xl font-bold tracking-tight">Interactive Demos</h1>
            <p className="text-lg text-muted-foreground">
              Experience my AI-powered solutions firsthand. Each demo showcases real capabilities you can use in your business.
            </p>
          </div>

          {/* Demo Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {demos.map((demo) => (
              <Card key={demo.id} className="hover:bg-muted/50 transition-colors">
                <Link href={`/demo/${demo.id}`}>
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="p-2 bg-muted rounded-lg">
                          {demo.icon}
                        </div>
                        <span className="text-xs bg-muted px-2 py-1 rounded-full">
                          {demo.category}
                        </span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg mb-2">{demo.title}</h3>
                        <p className="text-muted-foreground text-sm">{demo.description}</p>
                      </div>
                      <Button variant="outline" className="w-full group">
                        <PlayCircle className="h-4 w-4 mr-2 group-hover:scale-105 transition-transform" />
                        Try Demo
                        <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </div>
                  </CardContent>
                </Link>
              </Card>
            ))}
          </div>

          {/* How It Works */}
          <Card>
            <CardHeader>
              <CardTitle>How My AI Solutions Work</CardTitle>
              <CardDescription>
                Each solution follows a consistent, business-focused approach
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Code className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-medium">Business Analysis</h3>
                  <p className="text-sm text-muted-foreground">
                    I start by understanding your specific pain points and business goals.
                  </p>
                </div>
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Sparkles className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-medium">AI Implementation</h3>
                  <p className="text-sm text-muted-foreground">
                    I build custom AI solutions that integrate seamlessly with your workflows.
                  </p>
                </div>
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Zap className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-medium">Results Delivery</h3>
                  <p className="text-sm text-muted-foreground">
                    You get measurable results that eliminate manual work and save time.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* CTA */}
          <div className="text-center space-y-4">
            <h2 className="text-2xl font-bold">Ready to Transform Your Business?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              These demos showcase just a fraction of what's possible. Let's discuss how I can build custom AI solutions for your specific needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg">
                  Start a Project
                </Button>
              </Link>
              <Link href="/portfolio">
                <Button variant="outline" size="lg">
                  View Portfolio
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}