"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import {
  Zap,
  Shield,
  Users,
  TrendingUp,
  Clock,
  HeartHandshake,
} from "lucide-react"

const features = [
  {
    name: "Rapid Delivery",
    description: "Agile methodologies ensure fast, iterative development with continuous feedback loops.",
    icon: Zap,
  },
  {
    name: "Enterprise Security",
    description: "Bank-grade security practices with compliance to industry standards and regulations.",
    icon: Shield,
  },
  {
    name: "Expert Team",
    description: "Senior developers with 10+ years experience across diverse technology stacks.",
    icon: Users,
  },
  {
    name: "Scalable Solutions",
    description: "Architecture designed to grow with your business, from startup to enterprise.",
    icon: TrendingUp,
  },
  {
    name: "24/7 Support",
    description: "Round-the-clock maintenance and support to keep your systems running smoothly.",
    icon: Clock,
  },
  {
    name: "Partnership Approach",
    description: "We become an extension of your team, committed to your long-term success.",
    icon: HeartHandshake,
  },
]

export function FeaturesSection() {
  return (
    <section className="py-24 sm:py-32 bg-background overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-x-8 gap-y-16 lg:grid-cols-2 lg:items-center">
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-base font-semibold text-primary"
            >
              Why Choose EunnyTech
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl text-balance"
            >
              Built on Excellence, Driven by Innovation
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="mt-6 text-lg text-muted-foreground"
            >
              We combine technical expertise with a deep understanding of business needs 
              to deliver solutions that make a real impact.
            </motion.p>

            <dl className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * index }}
                  className="relative rounded-lg border border-border p-4 hover:border-primary/50 transition-colors"
                >
                  <dt className="flex items-center gap-3 text-sm font-semibold text-foreground">
                    <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary/10 text-primary">
                      <feature.icon className="h-4 w-4" />
                    </div>
                    {feature.name}
                  </dt>
                  <dd className="mt-2 text-sm text-muted-foreground">
                    {feature.description}
                  </dd>
                </motion.div>
              ))}
            </dl>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="relative lg:ml-8"
          >
            <div className="relative rounded-2xl overflow-hidden border border-border shadow-xl">
              <Image
                src="/images/team-collaboration.jpg"
                alt="EunnyTech team collaboration"
                width={800}
                height={600}
                className="w-full h-auto"
              />
            </div>
            {/* Floating stats card */}
            <div className="absolute -bottom-6 -left-6 rounded-xl border border-border bg-card p-6 shadow-lg">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <TrendingUp className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-2xl font-bold">50+</p>
                  <p className="text-sm text-muted-foreground">Projects Delivered</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
