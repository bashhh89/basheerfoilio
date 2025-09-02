import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  Brain,
  Code,
  Zap,
  Target,
  MessageSquare,
  BarChart3,
  CheckCircle,
  ArrowRight
} from "lucide-react";

export default function ServicesPage() {
  const services = [
    {
      icon: <Brain className="w-8 h-8" />,
      title: "AI Implementation",
      description: "Custom AI solutions integrated seamlessly into your existing workflows and processes.",
      features: ["OpenAI Integration", "Custom Training", "API Development", "No-Code Solutions"],
      color: "text-blue-600"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Process Automation",
      description: "Eliminate manual bottlenecks with intelligent automation systems that learn and adapt.",
      features: ["Workflow Automation", "Business Logic", "Error Handling", "Integration APIs"],
      color: "text-green-600"
    },
    {
      icon: <MessageSquare className="w-8 h-8" />,
      title: "AI Chatbots & Agents",
      description: "Intelligent conversational AI that transforms customer interactions and support.",
      features: ["Natural Language Processing", "Multi-platform Deployment", "Custom Training", "Analytics"],
      color: "text-purple-600"
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Business Intelligence",
      description: "AI-powered analytics and insights that drive strategic decision-making.",
      features: ["Data Analysis", "Predictive Modeling", "Custom Dashboards", "Reporting"],
      color: "text-orange-600"
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Consulting & Strategy",
      description: "Strategic guidance on AI adoption and implementation for maximum business impact.",
      features: ["AI Strategy", "Team Training", "Implementation Planning", "ROI Analysis"],
      color: "text-red-600"
    },
    {
      icon: <Code className="w-8 h-8" />,
      title: "Custom Development",
      description: "Bespoke AI solutions tailored to your specific business requirements and goals.",
      features: ["Full-Stack Development", "API Integration", "Database Design", "Cloud Deployment"],
      color: "text-indigo-600"
    }
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="container">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold tracking-tight mb-4">
            My Services
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            I help businesses transform their operations with AI-powered solutions that deliver real results.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-16">
          {services.map((service, index) => (
            <Card key={index} className="h-full flex flex-col group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardHeader>
                <div className={`mb-4 ${service.color}`}>
                  {service.icon}
                </div>
                <CardTitle className="group-hover:text-primary transition-colors">
                  {service.title}
                </CardTitle>
                <CardDescription>{service.description}</CardDescription>
              </CardHeader>

              <CardContent className="flex-1 flex flex-col">
                <div className="space-y-2 flex-1">
                  {service.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm">
                      <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-6">
                  <Link href="/contact">
                    <Button className="w-full group">
                      Get Started
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Process Section */}
        <div className="bg-muted rounded-2xl p-8 md:p-12 mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">How I Work</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              My proven process ensures successful AI implementation that delivers measurable results.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                step: "01",
                title: "Discovery & Analysis",
                description: "I analyze your business processes to identify automation opportunities and pain points."
              },
              {
                step: "02",
                title: "Solution Design",
                description: "Custom AI solution architecture designed specifically for your business requirements."
              },
              {
                step: "03",
                title: "Implementation & Training",
                description: "Seamless deployment with team training to ensure successful adoption and usage."
              }
            ].map((phase, index) => (
              <div key={index} className="text-center">
                <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-lg font-bold mx-auto mb-4">
                  {phase.step}
                </div>
                <h3 className="text-xl font-semibold mb-2">{phase.title}</h3>
                <p className="text-muted-foreground">{phase.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Business?</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Let's discuss your specific needs and how AI can drive growth for your business.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg">
                Start Your Project
              </Button>
            </Link>
            <Link href="/portfolio">
              <Button size="lg" variant="outline">
                View My Work
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}