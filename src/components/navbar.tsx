"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { DarkModeToggle } from "./DarkModeToggle"
import { Terminal, Package } from "lucide-react"

export function Navbar() {
  const pathname = usePathname()

  return (
    <nav className="border-b bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <Terminal className="h-6 w-6 text-blue-600" />
            <span className="font-bold text-xl">Commands.dev</span>
          </Link>

          {/* Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/commands"
              className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                pathname.startsWith("/commands")
                  ? "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300"
                  : "text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white"
              }`}
            >
              <Terminal className="h-4 w-4" />
              <span>Commands</span>
            </Link>
            <Link
              href="/brewfiles"
              className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                pathname.startsWith("/brewfiles")
                  ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300"
                  : "text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white"
              }`}
            >
              <Package className="h-4 w-4" />
              <span>Brewfiles</span>
            </Link>
          </div>

          {/* Right side */}
          <div className="flex items-center space-x-4">
            <DarkModeToggle />
          </div>
        </div>
      </div>
    </nav>
  )
}
