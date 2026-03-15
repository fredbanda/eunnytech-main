import { Metadata } from "next"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"

export const metadata: Metadata = {
  title: "Terms of Service | EunnyTech",
  description: "EunnyTech's terms of service governing the use of our website and services.",
}

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      
      <main className="pt-32 pb-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl font-bold text-foreground mb-8">Terms of Service</h1>
            <p className="text-muted-foreground mb-8">Last updated: March 2026</p>
            
            <div className="prose prose-lg dark:prose-invert max-w-none">
              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-foreground mb-4">1. Acceptance of Terms</h2>
                <p className="text-muted-foreground mb-4">
                  By accessing or using EunnyTech&apos;s website and services, you agree to be bound by these 
                  Terms of Service. If you do not agree to these terms, please do not use our services.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-foreground mb-4">2. Services</h2>
                <p className="text-muted-foreground mb-4">
                  EunnyTech provides web development, data engineering, DevOps, and related technology 
                  services. Specific terms for individual projects will be outlined in separate service agreements.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-foreground mb-4">3. Intellectual Property</h2>
                <p className="text-muted-foreground mb-4">
                  All content on this website, including text, graphics, logos, and software, is the 
                  property of EunnyTech and is protected by South African and international copyright laws.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-foreground mb-4">4. Client Responsibilities</h2>
                <p className="text-muted-foreground mb-4">When engaging our services, clients agree to:</p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>Provide accurate and complete information</li>
                  <li>Respond to requests for feedback in a timely manner</li>
                  <li>Pay invoices according to agreed terms</li>
                  <li>Maintain confidentiality of sensitive project information</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-foreground mb-4">5. Limitation of Liability</h2>
                <p className="text-muted-foreground mb-4">
                  EunnyTech shall not be liable for any indirect, incidental, special, or consequential 
                  damages arising from the use of our services, except where required by law.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-foreground mb-4">6. Governing Law</h2>
                <p className="text-muted-foreground mb-4">
                  These Terms shall be governed by and construed in accordance with the laws of the 
                  Republic of South Africa. Any disputes shall be subject to the exclusive jurisdiction 
                  of the courts of South Africa.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-foreground mb-4">7. Contact Information</h2>
                <p className="text-muted-foreground mb-4">
                  For questions about these Terms, please contact us at:
                </p>
                <div className="text-muted-foreground">
                  <p>EunnyTech (Pty) Ltd</p>
                  <p>Convention Square, 1 Lower Long St</p>
                  <p>Cape Town City Centre, Cape Town, 8001</p>
                  <p>Email: info@eunny.co.za</p>
                  <p>Phone: +27 81 440 2910</p>
                </div>
              </section>
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
