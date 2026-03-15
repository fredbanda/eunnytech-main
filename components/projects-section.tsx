"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowUpRight, Building2, GraduationCap, ShoppingCart, Heart } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const projects = [
  {
    title: "SecureBank Pro",
    description: "Complete digital banking platform with real-time transactions, fraud detection, and mobile banking integration for a major South African financial institution.",
    image: "/images/projects/banking-app.jpg",
    industry: "Banking & Finance",
    icon: Building2,
    technologies: ["C#", ".NET Core", "React", "PostgreSQL", "Azure"],
    results: "40% faster transactions, 99.9% uptime",
  },
  {
    title: "EduManage 360",
    description: "Comprehensive school management system handling 50,000+ students across multiple campuses with automated grading, attendance tracking, and parent portals.",
    image: "/images/projects/school-management.jpg",
    industry: "Education",
    icon: GraduationCap,
    technologies: ["Python", "Django", "Vue.js", "MySQL", "AWS"],
    results: "60% reduction in admin workload",
  },
  {
    title: "ShopSphere",
    description: "Multi-vendor e-commerce platform with inventory management, payment processing, and advanced analytics for a growing retail chain.",
    image: "/images/projects/ecommerce.jpg",
    industry: "Retail",
    icon: ShoppingCart,
    technologies: ["Next.js", "Node.js", "MongoDB", "Stripe", "Vercel"],
    results: "300% increase in online sales",
  },
  {
    title: "HealthHub Connect",
    description: "Patient management and telemedicine platform connecting healthcare providers with patients, featuring appointment scheduling and medical records.",
    image: "/images/projects/healthcare.jpg",
    industry: "Healthcare",
    icon: Heart,
    technologies: ["Ruby on Rails", "React Native", "PostgreSQL", "Docker"],
    results: "10,000+ consultations monthly",
  },
]

export function ProjectsSection() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Badge variant="outline" className="mb-4">
            Our Portfolio
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            Transforming Industries Through Technology
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            From banking to education, we deliver solutions that drive real business results
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="group overflow-hidden h-full bg-card hover:shadow-xl transition-all duration-300 border-border/50">
                <div className="relative h-56 overflow-hidden">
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
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Button asChild size="lg" variant="outline">
            <Link href="/portfolio">
              View All Projects
              <ArrowUpRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
