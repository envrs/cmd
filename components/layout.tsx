"use client"

import type { ReactNode } from "react"
import Navbar from "./navbar"
import Footer from "./footer"

interface LayoutProps {
  children: ReactNode
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors">
      <Navbar />
      <main className="pt-16">{children}</main>
      <Footer />
    </div>
  )
}
