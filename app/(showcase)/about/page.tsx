import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function AboutPage() {
  return (
    <div className="container py-12 md:py-24">
      <div className="mx-auto flex max-w-4xl flex-col gap-12">
        {/* Hero Section */}
        <div className="flex flex-col gap-6 text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            About <span className="text-muted-foreground">BasheerFolio</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Building the future of business automation through AI-powered solutions 
            that drive efficiency, intelligence, and growth.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid gap-8 md:grid-cols-2 items-center">
          <div className="space-y-4">
            <h2 className="text-3xl font-bold">My Story</h2>
            <p className="text-muted-foreground">
              With a passion for AI and automation, I specialize in creating practical, 
              production-ready solutions that solve real business problems. Each tool 
              in my portfolio represents years of experience in understanding how 
              technology can transform workflows.
            </p>
            <p className="text-muted-foreground">
              From document processing to customer intelligence, I focus on building 
              solutions that don't just demonstrate AI capabilities, but deliver 
              measurable business value from day one.
            </p>
          </div>
          <Card>
            <CardHeader>
              <CardTitle>Experience Highlights</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between">
                <span className="font-medium">AI Solutions Deployed</span>
                <span className="text-muted-foreground">50+</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Years in AI/ML</span>
                <span className="text-muted-foreground">8+</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Business Processes Automated</span>
                <span className="text-muted-foreground">200+</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Industries Served</span>
                <span className="text-muted-foreground">15+</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Approach Section */}
        <div className="space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">My Approach</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Every solution is built with three core principles in mind
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                    1
                  </div>
                  Production-Ready
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Every solution is built to handle real-world scenarios with proper 
                  error handling, security, and scalability considerations.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                    2
                  </div>
                  Business-Focused
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Technology serves the business, not the other way around. Each 
                  solution directly addresses workflow inefficiencies and business pain points.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                    3
                  </div>
                  Measurable Impact
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Success is measured in time saved, accuracy improved, and revenue 
                  generated. Every solution comes with clear ROI metrics.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
