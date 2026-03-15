import type { Metadata } from 'next'
import { Inter, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { ThemeProvider } from '@/components/theme-provider'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { Toaster } from 'sonner'
import './globals.css'

const _inter = Inter({ subsets: ["latin"], variable: '--font-inter' })
const _geistMono = Geist_Mono({ subsets: ["latin"], variable: '--font-geist-mono' })

export const metadata: Metadata = {
  title: "EunnyTech | Web Development, Data Engineering & DevOps",
  description:
    "EunnyTech is a Cape Town-based tech agency specializing in web development, data engineering, and DevOps. From legacy modernization to greenfield projects, we deliver innovative solutions across all technologies.",
  keywords: [
    "web development",
    "data engineering",
    "DevOps",
    "Cape Town",
    "South Africa",
    "software development",
    "legacy modernization",
    "cloud solutions",
  ],
  authors: [{ name: "EunnyTech" }],
  creator: "EunnyTech",
  openGraph: {
    type: "website",
    locale: "en_ZA",
    url: "https://eunnytech.co.za",
    siteName: "EunnyTech",
    title: "EunnyTech | Web Development, Data Engineering & DevOps",
    description:
      "Cape Town-based tech agency delivering innovative software solutions.",
  },
  twitter: {
    card: "summary_large_image",
    title: "EunnyTech | Web Development, Data Engineering & DevOps",
    description:
      "Cape Town-based tech agency delivering innovative software solutions.",
  },
  icons: {
    icon: [
      {
        url: "/favicon.ico",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/favicon.ico",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/favicon.ico",
        type: "image/ico",
      },
    ],
    apple: "/favicon.ico",
  },
};

export const viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#6366f1' },
    { media: '(prefers-color-scheme: dark)', color: '#818cf8' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <WhatsAppButton />
          <Toaster richColors position="top-right" />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}


