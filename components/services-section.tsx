"use client"

import { motion } from "framer-motion"
import {
  Globe,
  Database,
  Cloud,
  Workflow,
  Code2,
  Wrench,
  ArrowRight,
} from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const services = [
  {
    name: "Web Development",
    description:
      "Full-stack web applications using modern frameworks like Next.js, React, Django, Ruby on Rails, and .NET.",
    icon: Globe,
    href: "/services#web-development",
  },
  {
    name: "Data Engineering",
    description:
      "Build robust data pipelines, warehouses, and analytics platforms that turn raw data into actionable insights.",
    icon: Database,
    href: "/services#data-engineering",
  },
  {
    name: "DevOps & Cloud",
    description:
      "Streamline your deployment with CI/CD pipelines, containerization, and cloud infrastructure on AWS, Azure, or GCP.",
    icon: Cloud,
    href: "/services#devops",
  },
  {
    name: "Low-Code Solutions",
    description:
      "Rapid application development using low-code and no-code platforms for faster time-to-market.",
    icon: Workflow,
    href: "/services#low-code",
  },
  {
    name: "Legacy Modernization",
    description:
      "Transform outdated systems into modern, scalable applications while preserving business logic and data.",
    icon: Wrench,
    href: "/services#legacy",
  },
  {
    name: "Custom Software",
    description:
      "Bespoke software solutions in C#, Python, JavaScript, and more, tailored to your unique business needs.",
    icon: Code2,
    href: "/services#custom",
  },
]

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
}

export function ServicesSection() {
  return (
    <section className="py-24 sm:py-32 bg-secondary/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-base font-semibold text-primary"
          >
            Our Services
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl text-balance"
          >
            Everything You Need to Build & Scale
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-lg text-muted-foreground text-pretty"
          >
            From banking applications to school management systems, we have the expertise 
            to deliver solutions across any industry.
          </motion.p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-6 sm:mt-20 lg:max-w-none lg:grid-cols-3"
        >
          {services.map((service) => (
            <motion.div
              key={service.name}
              variants={item}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card p-8 transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <service.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-lg font-semibold text-foreground">
                {service.name}
              </h3>
              <p className="mt-2 flex-1 text-sm text-muted-foreground">
                {service.description}
              </p>
              <Link
                href={service.href}
                className="mt-6 inline-flex items-center text-sm font-medium text-primary hover:text-primary/80 transition-colors"
              >
                Learn more
                <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 flex justify-center"
        >
          <Button asChild size="lg">
            <Link href="/services">
              View All Services
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
