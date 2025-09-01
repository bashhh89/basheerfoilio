import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { projectsApi } from "@/lib/data";
import { AIInquiryHandler } from "@/components/ai/inquiry-handler";
import { 
  Star, 
  MapPin, 
  Clock, 
  Award, 
  Users, 
  Briefcase, 
  TrendingUp,
  Code,
  Brain,
  Zap,
  Target,
  CheckCircle,
  ArrowRight,
  Github,
  ExternalLink,
  Mail,
  Phone,
  Calendar,
  DollarSign,
  MessageSquare,
  Sparkles,
  Rocket,
  Shield,
  Globe,
  ChevronRight,
  PlayCircle
} from "lucide-react";

export default function HomePage() {
  const featuredProjects = projectsApi.getFeatured();

  return (
    <div className="min-h-screen bg-[#121212] text-white overflow-hidden">
      {/* Hero Section */}
      <section className="relative">
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A1A1A] via-[#121212] to-[#0A0A0A]"></div>
        <div className="container relative py-24 md:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              {/* Profile Header */}
              <div className="flex items-center gap-4 group">
                <div className="relative">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#3B82F6] to-[#00BFA6] rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-105 group-hover:shadow-lg group-hover:shadow-[#3B82F6]/20">
                    <span className="text-xl font-bold text-white">AB</span>
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-[#00BFA6] rounded-full border-2 border-[#121212] animate-pulse"></div>
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-white">Ahmad Basheer</h1>
                  <div className="flex items-center gap-2 text-[#8A8A8A] text-sm">
                    <MapPin className="w-4 h-4" />
                    <span>Amman, Jordan</span>
                    <div className="w-1 h-1 bg-[#8A8A8A] rounded-full"></div>
                    <Clock className="w-4 h-4" />
                    <span className="text-[#00BFA6]">Online</span>
                  </div>
                </div>
              </div>

              {/* Main Headline */}
              <div className="space-y-6">
                <h2 className="text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.1]">
                  AI Systems That{" "}
                  <span className="relative">
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3B82F6] to-[#00BFA6]">
                      Rescue Your Team
                    </span>
                    <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-[#3B82F6] to-[#00BFA6] opacity-30 blur-sm"></div>
                  </span>{" "}
                  From Manual Work
                </h2>
                <p className="text-xl text-[#B0B0B0] leading-relaxed max-w-2xl">
                  10+ years of business operations experience. I don&apos;t just build AI — I solve the real problems that drown teams in busywork.
                </p>
              </div>

              {/* Quick Stats */}
              <div className="flex gap-8">
                {[
                  { value: "$9K+", label: "Earned" },
                  { value: "21", label: "Projects" },
                  { value: "5.0", label: "Rating" }
                ].map((stat, index) => (
                  <div key={index} className="group cursor-default">
                    <div className="text-2xl font-bold text-white group-hover:text-[#3B82F6] transition-colors duration-300">{stat.value}</div>
                    <div className="text-sm text-[#8A8A8A]">{stat.label}</div>
                  </div>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="flex gap-4">
                <Link href="/portfolio">
                  <Button className="bg-[#2A2A2A] hover:bg-[#2E2E2E] border border-[#3A3A3A] text-white gap-2 px-6 py-3 rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-[#3B82F6]/20 hover:border-[#3B82F6]/50 group">
                    <Rocket className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
                    View Solutions
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button variant="outline" className="border-[#3A3A3A] text-[#B0B0B0] hover:text-white hover:border-[#00BFA6]/50 hover:bg-[#00BFA6]/5 gap-2 px-6 py-3 rounded-lg transition-all duration-300 group">
                    <MessageSquare className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
                    Let&apos;s Talk
                  </Button>
                </Link>
              </div>
            </div>

            {/* Right Side - Feature Cards */}
            <div className="space-y-4">
              {[
                {
                  icon: <CheckCircle className="w-5 h-5 text-[#00BFA6]" />,
                  title: "Recent Results",
                  items: [
                    "AI assessment tool (20+ adaptive questions)",
                    "SOW generator (5-minute custom proposals)", 
                    "Full SaaS platform with agent management"
                  ]
                },
                {
                  icon: <Star className="w-5 h-5 text-[#FFD700]" />,
                  title: "Client Feedback",
                  items: [
                    "\"Amazing guy to work with. Great communication and delivers excellent results.\""
                  ]
                },
                {
                  icon: <Zap className="w-5 h-5 text-[#3B82F6]" />,
                  title: "Fast Turnaround", 
                  items: [
                    "Response time < 24 hours. Available as needed for immediate start."
                  ]
                }
              ].map((card, index) => (
                <div key={index} className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl p-6 transition-all duration-300 hover:bg-[#1F1F1F] hover:border-[#3A3A3A] hover:shadow-lg hover:shadow-black/20 group cursor-default">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-[#2A2A2A] rounded-lg flex items-center justify-center group-hover:bg-[#3A3A3A] transition-colors duration-300">
                      {card.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold mb-3 text-white">{card.title}</h3>
                      <ul className="text-sm text-[#B0B0B0] space-y-2">
                        {card.items.map((item, i) => (
                          <li key={i} className="flex items-start gap-2">
                            {card.items.length > 1 && <span className="text-[#8A8A8A] mt-1">•</span>}
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-[#0F0F0F] border-t border-[#2A2A2A]">
        <div className="container">
          <div className="grid lg:grid-cols-4 gap-12">
            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-8 space-y-6">
                <div>
                  <h3 className="font-semibold mb-2 text-white">What I Do</h3>
                  <p className="text-sm text-[#8A8A8A]">
                    Business-focused AI solutions that eliminate manual bottlenecks
                  </p>
                </div>
                
                <div className="space-y-3">
                  {[
                    "No-code required",
                    "Immediate deployment", 
                    "ROI-focused approach"
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2 text-sm text-[#B0B0B0] group">
                      <CheckCircle className="w-4 h-4 text-[#00BFA6] group-hover:scale-110 transition-transform duration-300" />
                      <span className="group-hover:text-white transition-colors duration-300">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-3">
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  {
                    icon: <Brain className="w-6 h-6 text-[#3B82F6]" />,
                    title: "AI Implementation",
                    description: "Custom AI solutions that integrate seamlessly into your existing workflows and processes.",
                    features: ["OpenAI Integration", "Custom Training", "API Development"]
                  },
                  {
                    icon: <Code className="w-6 h-6 text-[#00BFA6]" />,
                    title: "Process Automation",
                    description: "Eliminate manual bottlenecks with intelligent automation systems that learn and adapt.",
                    features: ["n8n Workflows", "Business Logic", "Error Handling"]
                  },
                  {
                    icon: <Target className="w-6 h-6 text-[#FFD700]" />,
                    title: "Business Analysis", 
                    description: "Deep understanding of your pain points before building any technical solutions.",
                    features: ["Process Mapping", "ROI Analysis", "Risk Assessment"]
                  },
                  {
                    icon: <TrendingUp className="w-6 h-6 text-[#FF6B6B]" />,
                    title: "Consulting & Strategy",
                    description: "Strategic guidance on AI adoption and implementation for maximum business impact.",
                    features: ["AI Strategy", "Team Training", "Implementation Planning"]
                  }
                ].map((service, index) => (
                  <div key={index} className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl p-6 h-full transition-all duration-300 hover:bg-[#1F1F1F] hover:border-[#3A3A3A] hover:shadow-lg hover:shadow-black/20 hover:-translate-y-1 group">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 bg-[#2A2A2A] rounded-lg flex items-center justify-center group-hover:bg-[#3A3A3A] transition-all duration-300 group-hover:scale-105">
                        {service.icon}
                      </div>
                      <h3 className="font-semibold text-white">{service.title}</h3>
                    </div>
                    <p className="text-sm text-[#8A8A8A] mb-4 group-hover:text-[#B0B0B0] transition-colors duration-300">
                      {service.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {service.features.map((feature) => (
                        <span key={feature} className="text-xs bg-[#2A2A2A] text-[#B0B0B0] px-2 py-1 rounded-md transition-all duration-300 hover:bg-[#3A3A3A] hover:text-white">
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 bg-[#121212] border-t border-[#2A2A2A]">
        <div className="container">
          <div className="space-y-12">
            <div className="text-center space-y-4">
              <h2 className="text-3xl font-bold text-white">Featured Solutions</h2>
              <p className="text-[#8A8A8A] max-w-2xl mx-auto">
                Real projects that are transforming how businesses operate
              </p>
            </div>

            <div className="grid gap-6">
              {featuredProjects.map((project, index) => (
                <div key={project.id} className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl overflow-hidden transition-all duration-300 hover:bg-[#1F1F1F] hover:border-[#3A3A3A] hover:shadow-lg hover:shadow-black/20 group">
                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="md:col-span-2 p-6">
                      <div className="space-y-4">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="text-xl font-semibold mb-2 text-white group-hover:text-[#3B82F6] transition-colors duration-300">{project.title}</h3>
                            <p className="text-[#B0B0B0]">{project.shortDescription}</p>
                          </div>
                          <span className="text-xs bg-[#2A2A2A] text-[#B0B0B0] px-2 py-1 rounded-md">{project.category}</span>
                        </div>
                        
                        <p className="text-sm text-[#8A8A8A] group-hover:text-[#B0B0B0] transition-colors duration-300">
                          {project.longDescription}
                        </p>
                        
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.slice(0, 4).map((tech) => (
                            <span key={tech} className="text-xs bg-[#2A2A2A] text-[#B0B0B0] px-2 py-1 rounded-md transition-all duration-300 hover:bg-[#3A3A3A] hover:text-white">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    
                    <div className="p-6 bg-[#0F0F0F] flex flex-col justify-center">
                      <div className="space-y-4">
                        <div className="space-y-3">
                          {project.features.slice(0, 3).map((feature) => (
                            <div key={feature} className="flex items-center gap-2 text-sm text-[#B0B0B0] group/item">
                              <CheckCircle className="w-4 h-4 text-[#00BFA6] group-hover/item:scale-110 transition-transform duration-300" />
                              <span className="group-hover/item:text-white transition-colors duration-300">{feature}</span>
                            </div>
                          ))}
                        </div>
                        
                        <div className="flex gap-2">
                          {project.demoUrl && (
                            <Link href={project.demoUrl}>
                              <Button size="sm" className="bg-[#2A2A2A] hover:bg-[#2E2E2E] border border-[#3A3A3A] text-white gap-2 transition-all duration-300 hover:shadow-lg hover:shadow-[#3B82F6]/20 hover:border-[#3B82F6]/50 group/btn">
                                <PlayCircle className="w-4 h-4 group-hover/btn:scale-110 transition-transform duration-300" />
                                Demo
                              </Button>
                            </Link>
                          )}
                          <Link href="/contact">
                            <Button size="sm" variant="outline" className="border-[#3A3A3A] text-[#B0B0B0] hover:text-white hover:border-[#00BFA6]/50 hover:bg-[#00BFA6]/5 transition-all duration-300">
                              Learn More
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center">
              <Link href="/portfolio">
                <Button variant="outline" className="border-[#3A3A3A] text-[#B0B0B0] hover:text-white hover:border-[#3B82F6]/50 hover:bg-[#3B82F6]/5 gap-2 transition-all duration-300 group">
                  View All Solutions
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 bg-[#0F0F0F] border-t border-[#2A2A2A]">
        <div className="container">
          <div className="space-y-12">
            <div className="text-center space-y-4">
              <h2 className="text-3xl font-bold text-white">Experience Timeline</h2>
              <p className="text-[#8A8A8A]">
                A decade of business operations turned into AI expertise
              </p>
            </div>

            <div className="relative max-w-4xl mx-auto">
              <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-[#3B82F6] via-[#00BFA6] to-[#3B82F6]"></div>
              
              <div className="space-y-8">
                {[
                  {
                    year: "2022 - Present",
                    title: "Director | ASSISTED VIP",
                    description: "Pioneered AI-powered virtual assistant services",
                    achievements: [
                      "40% cost reduction through automation",
                      "Led integration of multiple AI platforms", 
                      "Built scalable AI solutions for recruitment"
                    ]
                  },
                  {
                    year: "2017 - Present",
                    title: "Recruitment Consultant | Visage.Jobs",
                    description: "Specialized in headhunting and talent acquisition",
                    achievements: [
                      "Sourced candidates for specialized roles",
                      "Built strong client partnerships",
                      "Developed recruitment automation processes"
                    ]
                  }
                ].map((item, index) => (
                  <div key={index} className="relative pl-12 group">
                    <div className="absolute left-2 w-4 h-4 bg-gradient-to-br from-[#3B82F6] to-[#00BFA6] rounded-full border-2 border-[#121212] group-hover:scale-125 transition-transform duration-300 shadow-lg shadow-[#3B82F6]/30"></div>
                    <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl p-6 transition-all duration-300 hover:bg-[#1F1F1F] hover:border-[#3A3A3A] hover:shadow-lg hover:shadow-black/20">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-xs bg-[#2A2A2A] text-[#00BFA6] px-2 py-1 rounded-md font-mono">{item.year}</span>
                        </div>
                        <h3 className="font-semibold text-white group-hover:text-[#3B82F6] transition-colors duration-300">{item.title}</h3>
                        <p className="text-[#B0B0B0]">{item.description}</p>
                        <ul className="space-y-2">
                          {item.achievements.map((achievement) => (
                            <li key={achievement} className="flex items-center gap-3 text-sm text-[#8A8A8A] group/item hover:text-[#B0B0B0] transition-colors duration-300">
                              <div className="w-1 h-1 bg-[#3B82F6] rounded-full group-hover/item:bg-[#00BFA6] transition-colors duration-300"></div>
                              <span>{achievement}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills & Demo Section */}
      <section className="py-20 bg-[#121212] border-t border-[#2A2A2A]">
        <div className="container">
          <div className="space-y-8">
            <div className="flex justify-center">
              <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl p-1 flex gap-1">
                {["Skills", "Languages", "Demo"].map((tab) => (
                  <button key={tab} className="px-4 py-2 text-sm font-medium text-[#B0B0B0] hover:text-white bg-[#2A2A2A] hover:bg-[#2E2E2E] rounded-lg transition-all duration-300 first:bg-[#3B82F6] first:text-white">
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            {/* Skills Content */}
            <div className="space-y-6">
              <div className="text-center space-y-2">
                <h3 className="text-xl font-semibold text-white">Technologies & Skills</h3>
                <p className="text-[#8A8A8A]">The tools I use to build AI solutions</p>
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  {
                    category: "AI & ML",
                    skills: ["OpenAI API", "AI Agent Development", "Prompt Engineering", "AI Consulting"]
                  },
                  {
                    category: "Development", 
                    skills: ["No-Code Development", "API Integration", "Firebase", "n8n"]
                  },
                  {
                    category: "Business",
                    skills: ["Process Management", "Business Analysis", "Project Management", "Staff Recruitment"]
                  }
                ].map((group) => (
                  <div key={group.category} className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl p-6 transition-all duration-300 hover:bg-[#1F1F1F] hover:border-[#3A3A3A] group">
                    <h4 className="font-semibold mb-4 text-white group-hover:text-[#3B82F6] transition-colors duration-300">{group.category}</h4>
                    <div className="flex flex-wrap gap-2">
                      {group.skills.map((skill) => (
                        <span key={skill} className="text-xs bg-[#2A2A2A] text-[#B0B0B0] px-3 py-1 rounded-full transition-all duration-300 hover:bg-[#3A3A3A] hover:text-white hover:scale-105">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#0F0F0F] border-t border-[#2A2A2A]">
        <div className="container">
          <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-2xl p-8 md:p-12 text-center space-y-6 transition-all duration-300 hover:bg-[#1F1F1F] hover:border-[#3A3A3A] hover:shadow-lg hover:shadow-black/20">
            <div className="space-y-4">
              <h2 className="text-3xl font-bold text-white">
                Ready to Transform Your Operations?
              </h2>
              <p className="text-[#8A8A8A] max-w-2xl mx-auto">
                If it&apos;s worth building, I&apos;ll build it. If not, you&apos;ll know in one conversation — no obligation.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button className="bg-[#2A2A2A] hover:bg-[#2E2E2E] border border-[#3A3A3A] text-white gap-2 px-8 py-3 transition-all duration-300 hover:shadow-lg hover:shadow-[#3B82F6]/20 hover:border-[#3B82F6]/50 group">
                  <Mail className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
                  Start Your Project
                </Button>
              </Link>
              <Link href="/portfolio">
                <Button variant="outline" className="border-[#3A3A3A] text-[#B0B0B0] hover:text-white hover:border-[#00BFA6]/50 hover:bg-[#00BFA6]/5 gap-2 px-8 py-3 transition-all duration-300 group">
                  <Briefcase className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
                  Browse Solutions
                </Button>
              </Link>
            </div>

            <div className="pt-6 border-t border-[#2A2A2A] text-sm text-[#8A8A8A]">
              Available for immediate start • Response time &lt; 24 hours • Based in Amman, Jordan
            </div>
          </div>
        </div>
      </section>

      {/* AI Assistant */}
      <section className="py-20 bg-[#121212]">
        <div className="container">
          <div className="space-y-8">
            <div className="text-center space-y-4">
              <h2 className="text-3xl font-bold text-white">Ask My AI Assistant</h2>
              <p className="text-[#8A8A8A] max-w-2xl mx-auto">
                Get instant answers about my services, experience, and how I can help your business.
              </p>
            </div>
            <div className="max-w-4xl mx-auto">
              <AIInquiryHandler />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}