import { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Button } from "@/components/ui/button"
import {
  ArrowRight,
  Globe,
  Database,
  Cloud,
  Workflow,
  Wrench,
  Code2,
  CheckCircle2,
} from "lucide-react"

export const metadata: Metadata = {
  title: "Services | EunnyTech",
  description: "Explore our comprehensive tech services including web development, data engineering, DevOps, and more.",
}

const services = [
  {
    id: "web-development",
    name: "Web Development",
    description:
      "We build modern, responsive web applications using the latest frameworks and technologies. From single-page applications to complex enterprise portals, we deliver solutions that engage users and drive results.",
    icon: Globe,
    image: "/images/services/web-development.jpg",
    features: [
      "Custom web applications with React, Next.js, Angular, or Vue",
      "E-commerce platforms with Shopify, WooCommerce, or custom builds",
      "Content management systems with headless CMS integration",
      "Progressive Web Apps (PWAs) for mobile-like experiences",
      "API development and third-party integrations",
      "Performance optimization and SEO best practices",
    ],
    technologies: ["React", "Next.js", "TypeScript", "Node.js", "Django", "Ruby on Rails", ".NET"],
  },
  {
    id: "data-engineering",
    name: "Data Engineering",
    description:
      "Transform your raw data into actionable insights. We design and implement robust data pipelines, warehouses, and analytics platforms that help you make data-driven decisions.",
    icon: Database,
    image: "/images/services/data-engineering.jpg",
    features: [
      "ETL/ELT pipeline design and implementation",
      "Data warehouse architecture on Snowflake, BigQuery, or Redshift",
      "Real-time data streaming with Kafka and Spark",
      "Business intelligence dashboards and reporting",
      "Data quality and governance frameworks",
      "Machine learning pipeline integration",
    ],
    technologies: ["Python", "Apache Spark", "Airflow", "dbt", "Snowflake", "BigQuery", "Kafka"],
  },
  {
    id: "devops",
    name: "DevOps & Cloud",
    description:
      "Accelerate your development lifecycle with modern DevOps practices. We help you build, deploy, and scale applications efficiently across any cloud platform.",
    icon: Cloud,
    image: "/images/services/devops.jpg",
    features: [
      "CI/CD pipeline setup with GitHub Actions, Jenkins, or GitLab",
      "Container orchestration with Docker and Kubernetes",
      "Infrastructure as Code with Terraform and Pulumi",
      "Cloud migration and optimization (AWS, Azure, GCP)",
      "Monitoring and observability with Prometheus, Grafana, Datadog",
      "Security automation and compliance",
    ],
    technologies: ["AWS", "Azure", "GCP", "Docker", "Kubernetes", "Terraform", "GitHub Actions"],
  },
  {
    id: "low-code",
    name: "Low-Code Solutions",
    description:
      "Rapid application development without sacrificing quality. We leverage low-code and no-code platforms to deliver solutions faster and more cost-effectively.",
    icon: Workflow,
    image: "/images/services/low-code.jpg",
    features: [
      "Power Platform solutions (Power Apps, Power Automate, Power BI)",
      "Salesforce customization and development",
      "Retool and Appsmith internal tools",
      "Zapier and Make.com automation workflows",
      "Airtable and Notion database applications",
      "Custom integrations and extensions",
    ],
    technologies: ["Power Platform", "Salesforce", "Retool", "Zapier", "Airtable", "Bubble"],
  },
  {
    id: "legacy",
    name: "Legacy Modernization",
    description:
      "Breathe new life into your existing systems. We specialize in modernizing legacy applications while preserving your business logic and data integrity.",
    icon: Wrench,
    image: "/images/services/legacy.jpg",
    features: [
      "Legacy system assessment and roadmap planning",
      "Incremental migration strategies (strangler fig pattern)",
      "Database modernization and optimization",
      "API layer creation for legacy integration",
      "Cloud-native transformation",
      "Documentation and knowledge transfer",
    ],
    technologies: ["COBOL to Java", "VB6 to .NET", "Oracle to PostgreSQL", "Monolith to Microservices"],
  },
  {
    id: "custom",
    name: "Custom Software",
    description:
      "When off-the-shelf solutions don't fit, we build custom software tailored to your unique business requirements and workflows.",
    icon: Code2,
    image: "/images/services/custom-software.jpg",
    features: [
      "Banking and financial applications",
      "School and education management systems",
      "Healthcare and patient management",
      "Logistics and inventory management",
      "CRM and ERP solutions",
      "Mobile applications (iOS, Android, React Native)",
    ],
    technologies: ["C#", "Python", "Java", "JavaScript", "Swift", "Kotlin", "React Native"],
  },
]

export default function ServicesPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-24 sm:py-32 overflow-hidden">
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-primary/10 blur-3xl" />
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] rounded-full bg-accent/10 blur-3xl" />
          </div>
          
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                Our <span className="gradient-text">Services</span>
              </h1>
              <p className="mt-6 text-lg text-muted-foreground text-pretty">
                Comprehensive technology solutions to power your business forward. 
                From web development to DevOps, we&apos;ve got you covered.
              </p>
            </div>
          </div>
        </section>

        {/* Services List */}
        <section className="py-12">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="space-y-32">
              {services.map((service, index) => (
                <div
                  key={service.id}
                  id={service.id}
                  className="scroll-mt-24"
                >
                  <div className={`grid grid-cols-1 gap-16 lg:grid-cols-2 lg:items-center ${
                    index % 2 === 1 ? "lg:grid-flow-col-dense" : ""
                  }`}>
                    <div className={index % 2 === 1 ? "lg:col-start-2" : ""}>
                      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                        <service.icon className="h-7 w-7" />
                      </div>
                      <h2 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl">
                        {service.name}
                      </h2>
                      <p className="mt-4 text-lg text-muted-foreground">
                        {service.description}
                      </p>
                      
                      <ul className="mt-8 space-y-3">
                        {service.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-3">
                            <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                            <span className="text-muted-foreground">{feature}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-8">
                        <p className="text-sm font-medium text-foreground mb-3">Technologies</p>
                        <div className="flex flex-wrap gap-2">
                          {service.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-8">
                        <Button asChild className="gap-2">
                          <Link href="/get-started">
                            Get Started
                            <ArrowRight className="h-4 w-4" />
                          </Link>
                        </Button>
                      </div>
                    </div>

                    <div className={index % 2 === 1 ? "lg:col-start-1" : ""}>
                      <div className="rounded-2xl overflow-hidden border border-border shadow-xl">
                        <Image
                          src={service.image}
                          alt={service.name}
                          width={800}
                          height={600}
                          className="w-full h-auto"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-secondary/30">
          <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Not Sure Which Service You Need?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
              Let&apos;s have a conversation about your challenges. We&apos;ll help you 
              identify the best solution for your business.
            </p>
            <div className="mt-10 flex items-center justify-center gap-4 flex-wrap">
              <Button asChild size="lg" className="gap-2">
                <Link href="/contact">
                  Contact Us
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="hover:bg-primary/10 hover:text-primary">
                <a href="https://wa.me/27814402910" target="_blank" rel="noopener noreferrer">
                  WhatsApp Us
                </a>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
