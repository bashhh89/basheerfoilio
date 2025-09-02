 import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AIInquiryHandler } from "@/components/ai/inquiry-handler";
import { ProjectBadge } from "@/components/project-badge";

export default function ContactPage() {
  return (
    <div className="container py-12 md:py-24">
      <ProjectBadge projectName="AI Customer Support System" />
      <div className="mx-auto flex max-w-4xl flex-col gap-12">
        {/* Hero Section */}
        <div className="flex flex-col gap-6 text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Get In <span className="text-muted-foreground">Touch</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Ready to transform your business with AI? Let's discuss how my solutions
            can address your specific needs and challenges.
          </p>
        </div>

        {/* Contact Options */}
        <div className="grid gap-8 md:grid-cols-2">
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Let's Start a Conversation</h2>
            <p className="text-muted-foreground">
              Whether you're interested in one of my existing solutions or need 
              something completely custom, I'm here to help. Every project starts 
              with understanding your unique challenges.
            </p>
            
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Schedule a Consultation</CardTitle>
                  <CardDescription>
                    30-minute discovery call to discuss your needs
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full">
                    Book Free Consultation
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Request a Quote</CardTitle>
                  <CardDescription>
                    Get pricing for existing solutions or custom development
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="outline" className="w-full">
                    Request Quote
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Technical Discussion</CardTitle>
                  <CardDescription>
                    Deep dive into implementation details and architecture
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="outline" className="w-full">
                    Schedule Tech Talk
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Contact Form Placeholder */}
          <Card>
            <CardHeader>
              <CardTitle>Send a Message</CardTitle>
              <CardDescription>
                Tell me about your project and I'll get back to you within 24 hours
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Name</label>
                <input 
                  className="w-full px-3 py-2 border rounded-md bg-background"
                  placeholder="Your name"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Email</label>
                <input 
                  type="email"
                  className="w-full px-3 py-2 border rounded-md bg-background"
                  placeholder="your@email.com"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Project Type</label>
                <select className="w-full px-3 py-2 border rounded-md bg-background">
                  <option>Existing Solution License</option>
                  <option>Custom Development</option>
                  <option>Consultation Only</option>
                  <option>Partnership Opportunity</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Message</label>
                <textarea 
                  className="w-full px-3 py-2 border rounded-md bg-background min-h-[100px]"
                  placeholder="Tell me about your project, timeline, and any specific requirements..."
                />
              </div>
              <Button className="w-full">
                Send Message
              </Button>
            </CardContent>
          </Card>
        </div>        {/* Additional Info */}
        <div className="text-center space-y-4 pt-8 border-t">
          <h3 className="text-xl font-bold">Response Time</h3>
          <p className="text-muted-foreground">
            I typically respond to all inquiries within 24 hours. For urgent projects, 
            I'm available for same-day consultation calls.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
            <span>🌍 Global Remote Work</span>
            <span>⚡ Rapid Prototyping</span>
            <span>🔒 NDA Available</span>
            <span>💼 Enterprise Ready</span>
          </div>
        </div>        {/* AI Assistant */}
        <div className="mt-12">
          <div className="max-w-2xl mx-auto">
            <AIInquiryHandler />
          </div>
        </div>
      </div>
    </div>
  );
}
