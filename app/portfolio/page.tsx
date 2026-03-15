import { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, Building2, GraduationCap, ShoppingCart, Heart, Factory, Plane, Code2, Database } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"

export const metadata: Metadata = {
  title: "Portfolio | EunnyTech - Our Work",
  description: "Explore our portfolio of successful projects across banking, education, healthcare, and more.",
}

const projects = [
  {
    title: "SecureBank Pro",
    description: "Complete digital banking platform with real-time transactions, fraud detection, and mobile banking integration for a major South African financial institution. Built with enterprise-grade security and compliance.",
    image: "/images/projects/banking-app.jpg",
    industry: "Banking & Finance",
    icon: Building2,
    technologies: ["C#", ".NET Core", "React", "PostgreSQL", "Azure", "Redis"],
    results: "40% faster transactions, 99.9% uptime",
    challenge: "Legacy mainframe system migration without service interruption",
    solution: "Implemented phased migration with parallel running systems and comprehensive data validation",
    featured: true,
  },
  {
    title: "EduManage 360",
    description: "Comprehensive school management system handling 50,000+ students across multiple campuses with automated grading, attendance tracking, and parent portals. Mobile-first design for accessibility.",
    image: "/images/projects/school-management.jpg",
    industry: "Education",
    icon: GraduationCap,
    technologies: ["Python", "Django", "Vue.js", "MySQL", "AWS", "Docker"],
    results: "60% reduction in admin workload",
    challenge: "Managing complex data relationships across multiple schools",
    solution: "Multi-tenant architecture with role-based access control",
    featured: true,
  },
  {
    title: "ShopSphere",
    description: "Multi-vendor e-commerce platform with inventory management, payment processing, and advanced analytics for a growing retail chain. Supports both B2B and B2C operations.",
    image: "/images/projects/ecommerce.jpg",
    industry: "Retail",
    icon: ShoppingCart,
    technologies: ["Next.js", "Node.js", "MongoDB", "Stripe", "Vercel", "Algolia"],
    results: "300% increase in online sales",
    challenge: "Scaling to handle Black Friday traffic spikes",
    solution: "Serverless architecture with auto-scaling and CDN optimization",
    featured: true,
  },
  {
    title: "HealthHub Connect",
    description: "Patient management and telemedicine platform connecting healthcare providers with patients, featuring appointment scheduling, medical records, and video consultations.",
    image: "/images/projects/healthcare.jpg",
    industry: "Healthcare",
    icon: Heart,
    technologies: ["Ruby on Rails", "React Native", "PostgreSQL", "Docker", "WebRTC"],
    results: "10,000+ consultations monthly",
    challenge: "POPIA compliance and data security requirements",
    solution: "End-to-end encryption with audit trails and consent management",
    featured: true,
  },
  {
    title: "ManufactureIQ",
    description: "IoT-enabled manufacturing intelligence platform with real-time production monitoring, predictive maintenance, and quality control analytics.",
    image: "/images/services/data-engineering.jpg",
    industry: "Manufacturing",
    icon: Factory,
    technologies: ["Python", "Apache Kafka", "TimescaleDB", "Grafana", "Azure IoT"],
    results: "25% reduction in downtime",
    challenge: "Processing millions of sensor readings in real-time",
    solution: "Event-driven architecture with stream processing",
    featured: false,
  },
  {
    title: "TravelEase Pro",
    description: "Corporate travel management platform with booking, expense tracking, and policy compliance. Integration with major airlines and hotel chains.",
    image: "/images/services/custom-software.jpg",
    industry: "Travel & Hospitality",
    icon: Plane,
    technologies: ["TypeScript", "NestJS", "React", "PostgreSQL", "Amadeus API"],
    results: "30% cost savings on travel spend",
    challenge: "Complex integration with multiple GDS systems",
    solution: "Unified API layer with provider-agnostic booking engine",
    featured: false,
  },
]

const industries = [
  { name: "All", count: projects.length },
  { name: "Banking & Finance", count: 1 },
  { name: "Education", count: 1 },
  { name: "Healthcare", count: 1 },
  { name: "Retail", count: 1 },
  { name: "Manufacturing", count: 1 },
  { name: "Travel & Hospitality", count: 1 },
]

export default function PortfolioPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <Badge variant="outline" className="mb-4">
              Our Portfolio
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
              Projects That Drive Real Results
            </h1>
            <p className="text-lg text-muted-foreground text-pretty">
              From startups to enterprises, we have delivered solutions that transform businesses 
              across multiple industries. Here is a selection of our proudest achievements.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 border-b border-border/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "150+", label: "Projects Delivered" },
              { value: "50+", label: "Happy Clients" },
              { value: "8+", label: "Industries Served" },
              { value: "99%", label: "Client Satisfaction" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Featured Projects */}
          <div className="mb-16">
            <h2 className="text-2xl font-bold text-foreground mb-8">Featured Projects</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {projects.filter(p => p.featured).map((project) => (
                <Card key={project.title} className="group overflow-hidden h-full bg-card hover:shadow-xl transition-all duration-300 border-border/50">
                  <div className="relative h-64 overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
                    <div className="absolute bottom-4 left-4 flex items-center gap-2">
                      <div className="p-2 rounded-lg bg-primary/20 backdrop-blur-sm">
                        <project.icon className="h-5 w-5 text-primary" />
                      </div>
                      <span className="text-sm font-medium text-foreground">{project.industry}</span>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground mb-4 text-pretty">
                      {project.description}
                    </p>
                    
                    <div className="space-y-3 mb-4">
                      <div>
                        <span className="text-xs font-semibold text-foreground uppercase tracking-wider">Challenge:</span>
                        <p className="text-sm text-muted-foreground">{project.challenge}</p>
                      </div>
                      <div>
                        <span className="text-xs font-semibold text-foreground uppercase tracking-wider">Solution:</span>
                        <p className="text-sm text-muted-foreground">{project.solution}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies.map((tech) => (
                        <Badge key={tech} variant="secondary" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex items-center justify-between pt-4 border-t border-border/50">
                      <span className="text-sm font-medium text-primary">{project.results}</span>
                      <ArrowUpRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Other Projects */}
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-8">More Projects</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.filter(p => !p.featured).map((project) => (
                <Card key={project.title} className="group overflow-hidden bg-card hover:shadow-lg transition-all duration-300 border-border/50">
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                    <div className="absolute bottom-3 left-3 flex items-center gap-2">
                      <project.icon className="h-4 w-4 text-primary" />
                      <span className="text-xs font-medium text-foreground">{project.industry}</span>
                    </div>
                  </div>
                  <CardContent className="p-5">
                    <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <Badge key={tech} variant="secondary" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                    <div className="text-sm font-medium text-primary">{project.results}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
              Ready to Start Your Project?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 text-pretty">
              Let us discuss how we can bring your vision to life with the same dedication 
              and expertise we have brought to all our clients.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg">
                <Link href="/get-started">
                  Start Your Project
                  <ArrowUpRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  )
}
