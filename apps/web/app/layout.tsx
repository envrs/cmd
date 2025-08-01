import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Commands & Brewfiles - Developer Tools Platform",
  description: "Discover useful terminal commands and curated Homebrew package collections for developers",
  keywords: ["terminal", "commands", "brewfiles", "homebrew", "developer tools"],
  authors: [{ name: "Commands.dev Team" }],
  openGraph: {
    title: "Commands & Brewfiles",
    description: "Developer tools platform for commands and package collections",
    type: "website",
    url: "https://commands.dev",
  },
  twitter: {
    card: "summary_large_image",
    title: "Commands & Brewfiles",
    description: "Developer tools platform for commands and package collections",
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
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
