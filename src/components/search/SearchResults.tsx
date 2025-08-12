"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Download, FileText, Database, Terminal, Code, Copy, ExternalLink, Loader2 } from "lucide-react"
import { toast } from "sonner"
import { exportToJSON, exportToCSV, exportToMarkdown, exportToWarpYAML, exportToShellScript } from "@/lib/export-utils"
import type { Command, Brewfile } from "@/lib/data-store"

interface SearchResultsProps {
  commands: Command[]
  brewfiles: Brewfile[]
  query: string
  isLoading?: boolean
}

export function SearchResults({ commands, brewfiles, query, isLoading }: SearchResultsProps) {
  const [isExporting, setIsExporting] = useState(false)
  const totalResults = commands.length + brewfiles.length

  const copyToClipboard = async (text: string, type: string) => {
    try {
      await navigator.clipboard.writeText(text)
      toast.success(`${type} copied to clipboard`)
    } catch (err) {
      toast.error("Failed to copy to clipboard")
    }
  }

  const handleExport = async (format: string) => {
    if (totalResults === 0) {
      toast.error("No results to export")
      return
    }

    setIsExporting(true)

    try {
      const exportData = {
        commands,
        brewfiles,
        query,
        exportedAt: new Date().toISOString(),
        exportType: "search",
        totalItems: totalResults,
      }

      let content: string
      let filename: string
      let mimeType: string

      switch (format) {
        case "json":
          content = exportToJSON(exportData)
          filename = `search-results-${new Date().toISOString().split("T")[0]}.json`
          mimeType = "application/json"
          break
        case "csv":
          content = exportToCSV(exportData)
          filename = `search-results-${new Date().toISOString().split("T")[0]}.csv`
          mimeType = "text/csv"
          break
        case "markdown":
          content = exportToMarkdown(exportData)
          filename = `search-results-${new Date().toISOString().split("T")[0]}.md`
          mimeType = "text/markdown"
          break
        case "warp":
          if (commands.length === 0) {
            toast.error("No commands in results for Warp workflow export")
            return
          }
          content = exportToWarpYAML(commands)
          filename = `search-warp-workflows-${new Date().toISOString().split("T")[0]}.yaml`
          mimeType = "text/yaml"
          break
        case "shell":
          if (commands.length === 0) {
            toast.error("No commands in results for shell script export")
            return
          }
          content = exportToShellScript(commands)
          filename = `search-commands-${new Date().toISOString().split("T")[0]}.sh`
          mimeType = "text/plain"
          break
        default:
          throw new Error("Unsupported format")
      }

      // Create and download file
      const blob = new Blob([content], { type: mimeType })
      const url = URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = filename
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)

      toast.success(`Exported ${totalResults} search results as ${format.toUpperCase()}`)
    } catch (error) {
      console.error("Export failed:", error)
      toast.error("Export failed. Please try again.")
    } finally {
      setIsExporting(false)
    }
  }

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[...Array(3)].map((_, i) => (
          <Card key={i} className="animate-pulse">
            <CardHeader>
              <div className="h-4 bg-gray-200 rounded w-3/4"></div>
              <div className="h-3 bg-gray-200 rounded w-1/2"></div>
            </CardHeader>
            <CardContent>
              <div className="h-3 bg-gray-200 rounded w-full mb-2"></div>
              <div className="h-3 bg-gray-200 rounded w-2/3"></div>
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  if (totalResults === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-500 dark:text-gray-400 mb-4">
          {query ? `No results found for "${query}"` : "No results found"}
        </div>
        <p className="text-sm text-gray-400">Try adjusting your search terms or filters</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Export Header */}
      <div className="flex items-center justify-between">
        <div className="text-sm text-gray-600 dark:text-gray-400">
          Found {totalResults} result{totalResults !== 1 ? "s" : ""}
          {query && ` for "${query}"`}
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" disabled={isExporting}>
              {isExporting ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Download className="w-4 h-4 mr-2" />}
              Export Results
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuItem onClick={() => handleExport("json")}>
              <Database className="w-4 h-4 mr-2" />
              Export as JSON
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => handleExport("csv")}>
              <FileText className="w-4 h-4 mr-2" />
              Export as CSV
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => handleExport("markdown")}>
              <FileText className="w-4 h-4 mr-2" />
              Export as Markdown
            </DropdownMenuItem>
            {commands.length > 0 && (
              <>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => handleExport("warp")}>
                  <Terminal className="w-4 h-4 mr-2" />
                  Export Warp Workflows (YAML)
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleExport("shell")}>
                  <Code className="w-4 h-4 mr-2" />
                  Export Shell Script
                </DropdownMenuItem>
              </>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Commands Results */}
      {commands.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Commands ({commands.length})</h3>
          {commands.map((command) => (
            <Card key={command.id} className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
                      {command.name}
                    </CardTitle>
                    <Badge variant="secondary" className="mt-1">
                      {command.category}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm" onClick={() => copyToClipboard(command.command, "Command")}>
                      <Copy className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="sm" asChild>
                      <a href={`/commands/${command.slug}`}>
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 dark:text-gray-300 mb-3">{command.description}</p>
                <div className="bg-gray-900 dark:bg-gray-950 rounded-lg p-3 mb-3">
                  <code className="text-green-400 font-mono text-sm">{command.command}</code>
                </div>
                {command.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {command.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Brewfiles Results */}
      {brewfiles.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Brewfiles ({brewfiles.length})</h3>
          {brewfiles.map((brewfile) => (
            <Card key={brewfile.id} className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
                      {brewfile.name}
                    </CardTitle>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="secondary">{brewfile.category}</Badge>
                      {brewfile.featured && <Badge variant="default">Featured</Badge>}
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" asChild>
                    <a href={`/brewfiles/${brewfile.slug}`}>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 dark:text-gray-300 mb-3">{brewfile.description}</p>
                <div className="text-sm text-gray-500 dark:text-gray-400 mb-3">
                  <span className="font-medium">{brewfile.packages.length}</span> packages •{" "}
                  <span className="font-medium">{brewfile.downloads}</span> downloads •{" "}
                  <span className="font-medium">{brewfile.stars}</span> stars
                </div>
                {brewfile.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {brewfile.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
