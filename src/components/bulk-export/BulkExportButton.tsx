"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Download, FileText, Database, Terminal, Code, Loader2 } from "lucide-react"
import { toast } from "sonner"
import { exportToJSON, exportToCSV, exportToMarkdown, exportToWarpYAML, exportToShellScript } from "@/lib/export-utils"
import type { Command, Brewfile } from "@/lib/data-store"

interface BulkExportButtonProps {
  type: "commands" | "brewfiles" | "all"
  commands?: Command[]
  brewfiles?: Brewfile[]
  filteredCommands?: Command[]
  filteredBrewfiles?: Brewfile[]
  className?: string
}

export function BulkExportButton({
  type,
  commands = [],
  brewfiles = [],
  filteredCommands,
  filteredBrewfiles,
  className,
}: BulkExportButtonProps) {
  const [isExporting, setIsExporting] = useState(false)

  // Use filtered data if available, otherwise use all data
  const exportCommands = filteredCommands || commands
  const exportBrewfiles = filteredBrewfiles || brewfiles
  const totalItems = exportCommands.length + exportBrewfiles.length

  const handleExport = async (format: string) => {
    if (totalItems === 0) {
      toast.error("No items to export")
      return
    }

    setIsExporting(true)

    try {
      const exportData = {
        commands: exportCommands,
        brewfiles: exportBrewfiles,
        query: "",
        exportedAt: new Date().toISOString(),
        exportType: "bulk",
        totalItems,
      }

      let content: string
      let filename: string
      let mimeType: string

      switch (format) {
        case "json":
          content = exportToJSON(exportData)
          filename = `${type}-export-${new Date().toISOString().split("T")[0]}.json`
          mimeType = "application/json"
          break
        case "csv":
          content = exportToCSV(exportData)
          filename = `${type}-export-${new Date().toISOString().split("T")[0]}.csv`
          mimeType = "text/csv"
          break
        case "markdown":
          content = exportToMarkdown(exportData)
          filename = `${type}-export-${new Date().toISOString().split("T")[0]}.md`
          mimeType = "text/markdown"
          break
        case "warp":
          if (exportCommands.length === 0) {
            toast.error("No commands available for Warp workflow export")
            return
          }
          content = exportToWarpYAML(exportCommands)
          filename = `warp-workflows-${new Date().toISOString().split("T")[0]}.yaml`
          mimeType = "text/yaml"
          break
        case "shell":
          if (exportCommands.length === 0) {
            toast.error("No commands available for shell script export")
            return
          }
          content = exportToShellScript(exportCommands)
          filename = `commands-${new Date().toISOString().split("T")[0]}.sh`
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

      toast.success(`Exported ${totalItems} items as ${format.toUpperCase()}`)
    } catch (error) {
      console.error("Export failed:", error)
      toast.error("Export failed. Please try again.")
    } finally {
      setIsExporting(false)
    }
  }

  const getButtonText = () => {
    if (isExporting) return "Exporting..."

    switch (type) {
      case "commands":
        return `Export Commands (${exportCommands.length})`
      case "brewfiles":
        return `Export Brewfiles (${exportBrewfiles.length})`
      case "all":
        return `Export All (${totalItems})`
      default:
        return "Export"
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className={className} disabled={isExporting || totalItems === 0}>
          {isExporting ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Download className="w-4 h-4 mr-2" />}
          {getButtonText()}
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
        {exportCommands.length > 0 && (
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
  )
}
