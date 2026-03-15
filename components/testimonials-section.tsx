"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Star } from "lucide-react"

const testimonials = [
  {
    content:
      "EunnyTech transformed our legacy banking system into a modern, scalable platform. Their expertise in .NET and cloud architecture is exceptional.",
    author: {
      name: "Sarah Johnson",
      role: "CTO, FinServe Bank",
      image: "/images/testimonials/sarah.jpg",
    },
  },
  {
    content:
      "The team delivered our school management system ahead of schedule. Their attention to detail and communication throughout the project was outstanding.",
    author: {
      name: "Michael Chen",
      role: "Director, EduTech Solutions",
      image: "/images/testimonials/michael.jpg",
    },
  },
  {
    content:
      "Working with EunnyTech on our data engineering pipeline was a game-changer. They helped us unlock insights we never knew existed in our data.",
    author: {
      name: "Amara Osei",
      role: "Head of Data, RetailCo",
      image: "/images/testimonials/amara.jpg",
    },
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-24 sm:py-32 bg-secondary/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-xl text-center"
        >
          <h2 className="text-base font-semibold text-primary">Testimonials</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl text-balance">
            Trusted by Industry Leaders
          </p>
        </motion.div>

        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 lg:max-w-none lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <motion.figure
              key={testimonial.author.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="rounded-2xl border border-border bg-card p-8 hover:shadow-lg transition-shadow"
            >
              <div className="flex gap-1 text-primary mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <blockquote className="text-foreground">
                <p>&ldquo;{testimonial.content}&rdquo;</p>
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-4">
                <Image
                  className="h-12 w-12 rounded-full object-cover border-2 border-border"
                  src={testimonial.author.image}
                  alt={testimonial.author.name}
                  width={48}
                  height={48}
                />
                <div>
                  <div className="font-semibold text-foreground">
                    {testimonial.author.name}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {testimonial.author.role}
                  </div>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  )
}
