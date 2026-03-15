"use client"

import { motion } from "framer-motion"
import Image from "next/image"

const technologies = [
  { name: "React", logo: "/images/tech/react.svg" },
  { name: "Next.js", logo: "/images/tech/nextjs.svg" },
  { name: "Python", logo: "/images/tech/python.svg" },
  { name: "TypeScript", logo: "/images/tech/typescript.svg" },
  { name: ".NET", logo: "/images/tech/dotnet.svg" },
  { name: "Node.js", logo: "/images/tech/nodejs.svg" },
  { name: "PostgreSQL", logo: "/images/tech/postgresql.svg" },
  { name: "AWS", logo: "/images/tech/aws.svg" },
]

export function TechStackSection() {
  return (
    <section className="py-16 border-y border-border bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-sm font-medium text-muted-foreground mb-8"
        >
          Trusted technologies powering our solutions
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-4 gap-8 md:grid-cols-8 items-center justify-items-center"
        >
          {technologies.map((tech, index) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="flex items-center justify-center grayscale hover:grayscale-0 transition-all opacity-60 hover:opacity-100"
            >
              <Image
                src={tech.logo}
                alt={tech.name}
                width={48}
                height={48}
                className="h-10 w-auto dark:invert"
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
