"use client"

import type { ReactNode } from "react"
import { Navbar } from "./navbar"
import { Footer } from "./footer"
import { ThemeProvider } from "./theme-provider"

interface LayoutProps {
  children: ReactNode
}

export function Layout({ children }: LayoutProps) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
    </ThemeProvider>
  )
}
