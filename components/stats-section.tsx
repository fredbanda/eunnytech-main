"use client"

import { motion } from "framer-motion"
import { Users, Briefcase, Award, Clock } from "lucide-react"

const stats = [
  {
    icon: Briefcase,
    value: "150+",
    label: "Projects Delivered",
    description: "Across 8+ industries",
  },
  {
    icon: Users,
    value: "50+",
    label: "Happy Clients",
    description: "From startups to enterprises",
  },
  {
    icon: Award,
    value: "10+",
    label: "Years Experience",
    description: "In software development",
  },
  {
    icon: Clock,
    value: "99%",
    label: "On-Time Delivery",
    description: "Meeting deadlines consistently",
  },
]

export function StatsSection() {
  return (
    <section className="py-16 bg-primary/5 border-y border-border/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 mb-4">
                <stat.icon className="h-6 w-6 text-primary" />
              </div>
              <div className="text-3xl md:text-4xl font-bold text-foreground mb-1">
                {stat.value}
              </div>
              <div className="text-base font-semibold text-foreground mb-1">
                {stat.label}
              </div>
              <div className="text-sm text-muted-foreground">
                {stat.description}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
