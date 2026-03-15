import { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Button } from "@/components/ui/button"
import { ArrowRight, Target, Eye, Heart, Users, Award, Globe } from "lucide-react"

export const metadata: Metadata = {
  title: "About Us | EunnyTech",
  description: "Learn about EunnyTech - a Cape Town-based tech agency specializing in web development, data engineering, and DevOps solutions.",
}

const values = [
  {
    name: "Innovation",
    description: "We stay ahead of the curve, continuously exploring new technologies and methodologies.",
    icon: Target,
  },
  {
    name: "Excellence",
    description: "We deliver nothing but the highest quality work, exceeding expectations every time.",
    icon: Award,
  },
  {
    name: "Integrity",
    description: "Transparency and honesty form the foundation of all our client relationships.",
    icon: Heart,
  },
  {
    name: "Collaboration",
    description: "We work as an extension of your team, ensuring seamless communication.",
    icon: Users,
  },
]

const stats = [
  { label: "Founded", value: "2015" },
  { label: "Team Members", value: "15+" },
  { label: "Countries Served", value: "8" },
  { label: "Client Satisfaction", value: "98%" },
]

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-24 sm:py-32 overflow-hidden">
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-primary/10 blur-3xl" />
          </div>
          
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                About <span className="gradient-text">EunnyTech</span>
              </h1>
              <p className="mt-6 text-lg text-muted-foreground text-pretty">
                We are a passionate team of developers, engineers, and innovators 
                dedicated to transforming businesses through technology.
              </p>
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-24 bg-secondary/30">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:items-center">
              <div>
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Our Story</h2>
                <div className="mt-6 space-y-4 text-muted-foreground">
                  <p>
                    Founded in 2015 in the heart of Cape Town, EunnyTech began with a simple 
                    mission: to help businesses harness the power of technology to achieve 
                    their goals.
                  </p>
                  <p>
                    What started as a small team of three developers has grown into a 
                    full-service tech agency with expertise spanning web development, 
                    data engineering, DevOps, and beyond.
                  </p>
                  <p>
                    Today, we serve clients across South Africa and internationally, 
                    from startups to enterprise organizations. Whether it&apos;s modernizing 
                    a legacy banking system or building a cutting-edge school management 
                    platform, we bring the same level of dedication and expertise to 
                    every project.
                  </p>
                </div>
                <div className="mt-8 flex items-center gap-4">
                  <Eye className="h-8 w-8 text-primary" />
                  <div>
                    <h3 className="font-semibold">Our Vision</h3>
                    <p className="text-sm text-muted-foreground">
                      To be Africa&apos;s most trusted technology partner.
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-4">
                  <Globe className="h-8 w-8 text-primary" />
                  <div>
                    <h3 className="font-semibold">Our Mission</h3>
                    <p className="text-sm text-muted-foreground">
                      Empowering businesses through innovative, scalable technology solutions.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="relative">
                <div className="rounded-2xl overflow-hidden border border-border shadow-xl">
                  <Image
                    src="/images/cape-town-office.jpg"
                    alt="EunnyTech Cape Town office"
                    width={800}
                    height={600}
                    className="w-full h-auto"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 rounded-xl border border-border bg-card p-6 shadow-lg">
                  <p className="text-3xl font-bold text-primary">10+</p>
                  <p className="text-sm text-muted-foreground">Years of Excellence</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-24 bg-background">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Our Values</h2>
              <p className="mt-4 text-lg text-muted-foreground">
                The principles that guide everything we do.
              </p>
            </div>

            <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 sm:grid-cols-2 lg:max-w-none lg:grid-cols-4">
              {values.map((value) => (
                <div
                  key={value.name}
                  className="rounded-2xl border border-border bg-card p-8 text-center hover:shadow-lg transition-shadow"
                >
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                    <value.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="mt-6 text-lg font-semibold">{value.name}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-24 bg-primary">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <dl className="grid grid-cols-2 gap-8 lg:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <dt className="text-sm text-primary-foreground/80">{stat.label}</dt>
                  <dd className="mt-2 text-4xl font-bold text-primary-foreground">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-24 bg-secondary/30">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Meet Our Team</h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Talented individuals united by a passion for technology.
              </p>
            </div>

            <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 sm:grid-cols-2 lg:max-w-none lg:grid-cols-3">
              {[
                { name: "Eunny Mkhize", role: "Founder & CEO", image: "/images/team/eunny.jpg" },
                { name: "Thabo Ndlovu", role: "Lead Developer", image: "/images/team/thabo.jpg" },
                { name: "Lerato Molefe", role: "Data Engineer", image: "/images/team/lerato.jpg" },
              ].map((person) => (
                <div
                  key={person.name}
                  className="rounded-2xl border border-border bg-card overflow-hidden hover:shadow-lg transition-shadow"
                >
                  <Image
                    src={person.image}
                    alt={person.name}
                    width={400}
                    height={400}
                    className="w-full h-64 object-cover"
                  />
                  <div className="p-6 text-center">
                    <h3 className="text-lg font-semibold">{person.name}</h3>
                    <p className="text-sm text-muted-foreground">{person.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-background">
          <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Ready to Work With Us?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
              Let&apos;s discuss how we can help bring your vision to life.
            </p>
            <div className="mt-10">
              <Button asChild size="lg" className="gap-2">
                <Link href="/contact">
                  Get in Touch
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
