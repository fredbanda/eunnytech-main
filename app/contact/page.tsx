import { Metadata } from "next"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { ContactForm } from "@/components/contact-form"
import { Mail, Phone, MapPin, Clock, MessageSquare } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Contact Us | EunnyTech",
  description: "Get in touch with EunnyTech. We'd love to hear about your project and discuss how we can help.",
}

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "info@eunny.co.za",
    href: "mailto:info@eunny.co.za",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+27 81 440 2910",
    href: "tel:+27814402910",
  },
  {
    icon: MessageSquare,
    label: "WhatsApp",
    value: "+27 81 440 2910",
    href: "https://wa.me/27814402910",
  },
  {
    icon: MapPin,
    label: "Address",
    value: "Convention Square, 1 Lower Long St, Cape Town City Centre, Cape Town, 8001",
    href: "https://maps.google.com/?q=Convention+Square,+1+Lower+Long+St,+Cape+Town+City+Centre,+Cape+Town,+8001",
  },
  {
    icon: Clock,
    label: "Business Hours",
    value: "Mon - Fri: 8:00 AM - 6:00 PM (SAST)",
    href: null,
  },
]

export default function ContactPage() {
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
                Get in <span className="gradient-text">Touch</span>
              </h1>
              <p className="mt-6 text-lg text-muted-foreground text-pretty">
                Have a project in mind? We&apos;d love to hear from you. Send us a message 
                and we&apos;ll respond as soon as possible.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-12 pb-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
              {/* Contact Form */}
              <div className="rounded-2xl border border-border bg-card p-8 shadow-lg">
                <h2 className="text-2xl font-bold mb-2">Send Us a Message</h2>
                <p className="text-muted-foreground mb-8">
                  Fill out the form below and we&apos;ll get back to you within 24 hours.
                </p>
                <ContactForm />
              </div>

              {/* Contact Info */}
              <div>
                <h2 className="text-2xl font-bold mb-8">Contact Information</h2>
                
                <div className="space-y-6">
                  {contactInfo.map((item) => (
                    <div key={item.label} className="flex items-start gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary flex-shrink-0">
                        <item.icon className="h-6 w-6" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">{item.label}</p>
                        {item.href ? (
                          <a
                            href={item.href}
                            target={item.href.startsWith("http") ? "_blank" : undefined}
                            rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                            className="text-foreground hover:text-primary transition-colors"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="text-foreground">{item.value}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Quick Actions */}
                <div className="mt-12 p-6 rounded-xl bg-secondary/50 border border-border">
                  <h3 className="font-semibold mb-4">Prefer to Chat?</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Reach us directly on WhatsApp for quick responses.
                  </p>
                  <Button asChild className="w-full gap-2">
                    <a 
                      href="https://wa.me/27814402910" 
                      target="_blank" 
                      rel="noopener noreferrer"
                    >
                      <MessageSquare className="h-4 w-4" />
                      Chat on WhatsApp
                    </a>
                  </Button>
                </div>

                {/* Map */}
                <div className="mt-8 rounded-xl overflow-hidden border border-border h-64">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3310.8098892927813!2d18.423!3d-33.917!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1dcc6749a30e8b79%3A0x8b0e5d8c4b0e0e0e!2sConvention%20Square%2C%201%20Lower%20Long%20St%2C%20Cape%20Town%20City%20Centre%2C%20Cape%20Town%2C%208001!5e0!3m2!1sen!2sza!4v1710000000000!5m2!1sen!2sza"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="EunnyTech Office Location"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
