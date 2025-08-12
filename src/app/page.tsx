"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BulkExportButton } from "@/components/bulk-export/BulkExportButton"
import { ArrowRight, Terminal, Package, Download, Star, TrendingUp, Database, FileText, Code } from "lucide-react"
import Link from "next/link"
import { getAllCommands, getAllBrewfiles } from "@/lib/data-store"
import type { Command, Brewfile } from "@/lib/data-store"
import { ImportButton } from "@/components/import/ImportButton"
import { addCommands, addBrewfiles } from "@/lib/data-store"

interface Stats {
  totalCommands: number
  totalBrewfiles: number
  totalDownloads: number
  featuredBrewfiles: number
}

export default function HomePage() {
  const [commands, setCommands] = useState<Command[]>([])
  const [brewfiles, setBrewfiles] = useState<Brewfile[]>([])
  const [stats, setStats] = useState<Stats>({
    totalCommands: 0,
    totalBrewfiles: 0,
    totalDownloads: 0,
    featuredBrewfiles: 0,
  })
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const loadData = async () => {
      try {
        const [commandsData, brewfilesData] = await Promise.all([getAllCommands(), getAllBrewfiles()])

        setCommands(commandsData)
        setBrewfiles(brewfilesData)

        // Calculate stats
        const totalDownloads = brewfilesData.reduce((sum, bf) => sum + bf.downloads, 0)
        const featuredBrewfiles = brewfilesData.filter((bf) => bf.featured).length

        setStats({
          totalCommands: commandsData.length,
          totalBrewfiles: brewfilesData.length,
          totalDownloads,
          featuredBrewfiles,
        })
      } catch (error) {
        console.error("Failed to load data:", error)
      } finally {
        setIsLoading(false)
      }
    }

    loadData()
  }, [])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
        <div className="container mx-auto px-4 py-16">
          <div className="animate-pulse space-y-8">
            <div className="text-center space-y-4">
              <div className="h-12 bg-gray-200 rounded w-3/4 mx-auto"></div>
              <div className="h-6 bg-gray-200 rounded w-1/2 mx-auto"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-32 bg-gray-200 rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-16">
        <div className="space-y-16">
          {/* Hero Section */}
          <div className="text-center space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white">Commands & Brewfiles</h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                Discover, share, and export command-line tools and curated Homebrew package collections. Build your
                perfect development environment.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-black hover:bg-gray-800 text-white">
                <Link href="/commands">
                  <Terminal className="w-5 h-5 mr-2" />
                  Browse Commands
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/brewfiles">
                  <Package className="w-5 h-5 mr-2" />
                  Explore Brewfiles
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card className="text-center">
              <CardHeader className="pb-3">
                <Terminal className="w-8 h-8 mx-auto text-blue-600" />
                <CardTitle className="text-2xl font-bold">{stats.totalCommands}</CardTitle>
                <CardDescription>Commands Available</CardDescription>
              </CardHeader>
            </Card>

            <Card className="text-center">
              <CardHeader className="pb-3">
                <Package className="w-8 h-8 mx-auto text-green-600" />
                <CardTitle className="text-2xl font-bold">{stats.totalBrewfiles}</CardTitle>
                <CardDescription>Brewfiles Curated</CardDescription>
              </CardHeader>
            </Card>

            <Card className="text-center">
              <CardHeader className="pb-3">
                <Download className="w-8 h-8 mx-auto text-purple-600" />
                <CardTitle className="text-2xl font-bold">{stats.totalDownloads.toLocaleString()}</CardTitle>
                <CardDescription>Total Downloads</CardDescription>
              </CardHeader>
            </Card>

            <Card className="text-center">
              <CardHeader className="pb-3">
                <Star className="w-8 h-8 mx-auto text-yellow-600" />
                <CardTitle className="text-2xl font-bold">{stats.featuredBrewfiles}</CardTitle>
                <CardDescription>Featured Collections</CardDescription>
              </CardHeader>
            </Card>
          </div>

          {/* Features Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="p-6">
              <CardHeader className="pb-4">
                <div className="flex items-center gap-3">
                  <Terminal className="w-8 h-8 text-blue-600" />
                  <div>
                    <CardTitle className="text-xl">Command Library</CardTitle>
                    <CardDescription>Curated collection of useful command-line tools and scripts</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                  <li>• Export as Warp Workflows (YAML format)</li>
                  <li>• Generate executable shell scripts</li>
                  <li>• Search by command, description, or tags</li>
                  <li>• Copy commands with one click</li>
                </ul>
                <Button asChild variant="outline" className="w-full bg-transparent">
                  <Link href="/commands">
                    Explore Commands
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="p-6">
              <CardHeader className="pb-4">
                <div className="flex items-center gap-3">
                  <Package className="w-8 h-8 text-green-600" />
                  <div>
                    <CardTitle className="text-xl">Brewfile Collections</CardTitle>
                    <CardDescription>
                      Curated Homebrew package collections for different development setups
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                  <li>• Export in multiple formats (JSON, CSV, Markdown)</li>
                  <li>• Filter by category and featured collections</li>
                  <li>• Search by packages, author, or description</li>
                  <li>• View package lists and installation stats</li>
                </ul>
                <Button asChild variant="outline" className="w-full bg-transparent">
                  <Link href="/brewfiles">
                    Browse Brewfiles
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Export Section */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg">
            <div className="text-center space-y-6">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Import & Export Everything</h2>
                <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                  Import your existing data or export all commands and brewfiles in your preferred format. Perfect for
                  backup, sharing, or migration to other systems.
                </p>
              </div>

              {/* Import Section */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Import Data</h3>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <ImportButton
                    type="commands"
                    commands={commands}
                    onImportComplete={async (data) => {
                      if (data.commands) await addCommands(data.commands)
                      if (data.brewfiles) await addBrewfiles(data.brewfiles)
                      // Refresh data
                      const [updatedCommands, updatedBrewfiles] = await Promise.all([
                        getAllCommands(),
                        getAllBrewfiles(),
                      ])
                      setCommands(updatedCommands)
                      setBrewfiles(updatedBrewfiles)
                    }}
                    className="sm:w-auto"
                  />
                  <ImportButton
                    type="brewfiles"
                    brewfiles={brewfiles}
                    onImportComplete={async (data) => {
                      if (data.commands) await addCommands(data.commands)
                      if (data.brewfiles) await addBrewfiles(data.brewfiles)
                      // Refresh data
                      const [updatedCommands, updatedBrewfiles] = await Promise.all([
                        getAllCommands(),
                        getAllBrewfiles(),
                      ])
                      setCommands(updatedCommands)
                      setBrewfiles(updatedBrewfiles)
                    }}
                    className="sm:w-auto"
                  />
                  <ImportButton
                    type="all"
                    onImportComplete={async (data) => {
                      if (data.commands) await addCommands(data.commands)
                      if (data.brewfiles) await addBrewfiles(data.brewfiles)
                      // Refresh data
                      const [updatedCommands, updatedBrewfiles] = await Promise.all([
                        getAllCommands(),
                        getAllBrewfiles(),
                      ])
                      setCommands(updatedCommands)
                      setBrewfiles(updatedBrewfiles)
                    }}
                    className="sm:w-auto"
                  />
                </div>
              </div>

              {/* Export Section */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Export Data</h3>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <BulkExportButton type="commands" commands={commands} className="sm:w-auto" />
                  <BulkExportButton type="brewfiles" brewfiles={brewfiles} className="sm:w-auto" />
                  <BulkExportButton type="all" commands={commands} brewfiles={brewfiles} className="sm:w-auto" />
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-center text-sm text-gray-500 dark:text-gray-400">
                <div className="flex flex-col items-center gap-1">
                  <Database className="w-5 h-5" />
                  <span>JSON</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <TrendingUp className="w-5 h-5" />
                  <span>CSV</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <FileText className="w-5 h-5" />
                  <span>Markdown</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <Terminal className="w-5 h-5" />
                  <span>Warp YAML</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <Code className="w-5 h-5" />
                  <span>Shell Script</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
