"use client"

import type React from "react"
import { Navbar } from "./navbar"
import { Footer } from "./footer"

interface LayoutProps {
  children: React.ReactNode
}

export const siteTitle = "Commands.dev - Find commands at the speed of thought"
export const siteDescription =
  "Commands.dev is a searchable, templated catalog of popular terminal commands curated from across the internet."

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  )
}
