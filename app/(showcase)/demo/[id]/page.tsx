import { notFound } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

// This would typically come from a database or CMS
const demoData = {
  "autonomous-marketer": {
    title: "Autonomous Marketing Assistant",
    description: "Turn a single keyword into a complete marketing content suite",
    features: [
      "AI-powered keyword research and analysis",
      "Blog post generation with SEO optimization", 
      "Social media content creation",
      "Content calendar planning",
      "Multi-platform formatting"
    ],
    demoSteps: [
      "Enter your target keyword or topic",
      "AI analyzes market trends and competition",
      "Generates comprehensive blog post",
      "Creates social media snippets",
      "Provides content distribution strategy"
    ]
  },
  "document-processor": {
    title: "Intelligent Document Processor",
    description: "Extract and organize information from any document format",
    features: [
      "Multi-format document support (PDF, DOC, images)",
      "AI-powered data extraction",
      "Custom template learning",
      "Structured data output",
      "API integration ready"
    ],
    demoSteps: [
      "Upload your document",
      "AI identifies document structure",
      "Extracts key information",
      "Organizes data into structured format",
      "Export as JSON, CSV, or integrate via API"
    ]
  }
};

export default function DemoPage({
  params,
}: {
  params: { id: string };
}) {
  const demo = demoData[params.id as keyof typeof demoData];
  
  if (!demo) {
    notFound();
  }

  return (
    <div className="container py-12 md:py-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-12">
        {/* Header */}
        <div className="flex flex-col gap-6 text-center">
          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <Link href="/portfolio" className="hover:text-foreground">Solutions Hub</Link>
            <span>/</span>
            <span>Demo</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            {demo.title}
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            {demo.description}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button size="lg">
              Try Live Demo
            </Button>
            <Link href="/contact">
              <Button size="lg" variant="outline">
                Get Custom Quote
              </Button>
            </Link>
          </div>
        </div>

        {/* Demo Interface Placeholder */}
        <Card>
          <CardHeader>
            <CardTitle>Interactive Demo</CardTitle>
            <CardDescription>
              Experience the power of {demo.title} with this live demonstration
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-primary-foreground"
                  >
                    <polygon points="5 3 19 12 5 21 5 3" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold">Interactive Demo Loading...</h3>
                  <p className="text-sm text-muted-foreground">
                    Click "Try Live Demo" to experience the full functionality
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Features & Process */}
        <div className="grid gap-8 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Key Features</CardTitle>
              <CardDescription>
                What makes this solution powerful
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {demo.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                    </div>
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>How It Works</CardTitle>
              <CardDescription>
                Step-by-step process overview
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ol className="space-y-3">
                {demo.demoSteps.map((step, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center flex-shrink-0 text-xs font-bold">
                      {i + 1}
                    </div>
                    <span className="text-sm">{step}</span>
                  </li>
                ))}
              </ol>
            </CardContent>
          </Card>
        </div>

        {/* CTA Section */}
        <Card>
          <CardContent className="p-8 text-center">
            <h2 className="text-2xl font-bold mb-4">Ready to Implement This Solution?</h2>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              This solution can be customized for your specific needs and deployed 
              within your existing infrastructure. Let's discuss implementation details.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link href="/contact">
                <Button size="lg">
                  Schedule Consultation
                </Button>
              </Link>
              <Link href="/portfolio">
                <Button size="lg" variant="outline">
                  View All Solutions
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
