import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Commands & Brewfiles - Developer Tools Platform",
  description:
    "Discover useful terminal commands and curated Homebrew package collections. Streamline your development workflow with community-driven tools.",
  keywords: ["terminal", "commands", "homebrew", "brewfiles", "developer tools", "cli"],
  authors: [{ name: "Commands & Brewfiles Team" }],
  openGraph: {
    title: "Commands & Brewfiles - Developer Tools Platform",
    description: "Discover useful terminal commands and curated Homebrew package collections.",
    type: "website",
    url: "https://commands-brewfiles.vercel.app",
  },
  twitter: {
    card: "summary_large_image",
    title: "Commands & Brewfiles - Developer Tools Platform",
    description: "Discover useful terminal commands and curated Homebrew package collections.",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
