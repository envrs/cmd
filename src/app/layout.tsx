import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Commands & Brewfiles - Developer Tools",
  description: "Find commands at the speed of thought and discover curated Brewfiles",
  keywords: ["commands", "brewfiles", "developer tools", "terminal", "homebrew"],
  authors: [{ name: "Commands Dev Team" }],
  openGraph: {
    title: "Commands & Brewfiles - Developer Tools",
    description: "Find commands at the speed of thought and discover curated Brewfiles",
    type: "website",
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
