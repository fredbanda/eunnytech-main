import { Metadata } from "next"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { ProjectInquiryForm } from "@/components/project-inquiry-form"
import { CheckCircle2, Clock, Users, Rocket } from "lucide-react"

export const metadata: Metadata = {
  title: "Get Started | EunnyTech",
  description: "Start your project with EunnyTech. Tell us about your needs and we'll create a custom solution for you.",
}

const steps = [
  {
    icon: Users,
    title: "Discovery Call",
    description: "We'll schedule a call to understand your business, challenges, and goals.",
  },
  {
    icon: Clock,
    title: "Proposal & Timeline",
    description: "Receive a detailed proposal with scope, timeline, and transparent pricing.",
  },
  {
    icon: Rocket,
    title: "Development Begins",
    description: "Our team starts building your solution with regular updates and demos.",
  },
  {
    icon: CheckCircle2,
    title: "Launch & Support",
    description: "We deploy your solution and provide ongoing support and maintenance.",
  },
]

export default function GetStartedPage() {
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
                Let&apos;s Build Something <span className="gradient-text">Amazing</span>
              </h1>
              <p className="mt-6 text-lg text-muted-foreground text-pretty">
                Tell us about your project and we&apos;ll get back to you with a customized 
                solution. No commitment required.
              </p>
            </div>
          </div>
        </section>

        {/* Process Steps */}
        <section className="py-12 bg-secondary/30">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <h2 className="text-center text-2xl font-bold mb-12">Our Process</h2>
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((step, index) => (
                <div key={step.title} className="relative text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <step.icon className="h-7 w-7" />
                  </div>
                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-7 left-[60%] w-[80%] h-0.5 bg-border" />
                  )}
                  <h3 className="mt-4 font-semibold">{step.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Form Section */}
        <section className="py-24">
          <div className="mx-auto max-w-3xl px-6 lg:px-8">
            <div className="rounded-2xl border border-border bg-card p-8 shadow-lg">
              <h2 className="text-2xl font-bold mb-2">Project Inquiry</h2>
              <p className="text-muted-foreground mb-8">
                Fill out the form below to get started. The more details you provide, 
                the better we can tailor our proposal to your needs.
              </p>
              <ProjectInquiryForm />
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-24 bg-secondary/30">
          <div className="mx-auto max-w-3xl px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-center mb-12">Frequently Asked Questions</h2>
            <div className="space-y-6">
              {[
                {
                  q: "How long does a typical project take?",
                  a: "Project timelines vary based on complexity. A simple web application might take 4-8 weeks, while larger enterprise solutions can take 3-6 months. We'll provide a detailed timeline in our proposal.",
                },
                {
                  q: "What is your pricing model?",
                  a: "We offer both fixed-price and time-and-materials pricing models depending on the project scope. For well-defined projects, we prefer fixed pricing. For ongoing or evolving projects, time-and-materials often works better.",
                },
                {
                  q: "Do you provide ongoing support?",
                  a: "Yes! We offer various support and maintenance packages to ensure your solution continues to run smoothly after launch. This includes bug fixes, security updates, and feature enhancements.",
                },
                {
                  q: "What technologies do you specialize in?",
                  a: "We work with a wide range of technologies including React, Next.js, Python, Django, .NET, Ruby on Rails, and more. We'll recommend the best stack for your specific needs.",
                },
              ].map((faq) => (
                <div key={faq.q} className="rounded-lg border border-border bg-card p-6">
                  <h3 className="font-semibold">{faq.q}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
