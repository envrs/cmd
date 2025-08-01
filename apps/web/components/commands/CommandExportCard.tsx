"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Copy, Download, FileText, Terminal } from "lucide-react"
import { copyToClipboard } from "@/lib/utils"
import type { Workflow } from "@prisma/client"

interface CommandExportCardProps {
  command: Workflow
}

interface Parameter {
  name: string
  description: string
  required: boolean
  defaultValue?: string
}

export function CommandExportCard({ command }: CommandExportCardProps) {
  const [parameters, setParameters] = useState<Record<string, string>>({})
  const [copied, setCopied] = useState<string | null>(null)

  // Parse parameters from command description or use mock data
  const commandParameters: Parameter[] = [
    {
      name: "path",
      description: "Optional path to list (defaults to current directory)",
      required: false,
      defaultValue: "",
    },
  ]

  const handleParameterChange = (paramName: string, value: string) => {
    setParameters((prev) => ({
      ...prev,
      [paramName]: value,
    }))
  }

  const buildFinalCommand = () => {
    let finalCommand = command.command

    commandParameters.forEach((param) => {
      const value = parameters[param.name] || param.defaultValue || ""
      if (value) {
        finalCommand += ` ${value}`
      }
    })

    return finalCommand
  }

  const handleCopy = async (text: string, type: string) => {
    try {
      await copyToClipboard(text)
      setCopied(type)
      setTimeout(() => setCopied(null), 2000)
    } catch (error) {
      console.error("Failed to copy:", error)
    }
  }

  const exportAsWarpWorkflow = () => {
    const warpWorkflow = {
      name: command.name,
      command: buildFinalCommand(),
      tags: command.tags || [],
      description: command.description,
    }

    const blob = new Blob([JSON.stringify(warpWorkflow, null, 2)], {
      type: "application/json",
    })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${command.slug}.warp-workflow.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const exportAsShellScript = () => {
    const shellScript = `#!/bin/bash
# ${command.name}
# ${command.description}

${buildFinalCommand()}
`

    const blob = new Blob([shellScript], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${command.slug}.sh`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const exportAsMarkdown = () => {
    const markdown = `# ${command.name}

${command.description}

## Command

\`\`\`bash
${buildFinalCommand()}
\`\`\`

## Tags

${command.tags?.map((tag) => `- ${tag}`).join("\n") || "No tags"}

## Category

${command.category || "Uncategorized"}
`

    const blob = new Blob([markdown], { type: "text/markdown" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${command.slug}.md`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-2xl font-bold">{command.name}</CardTitle>
          {command.category && (
            <Badge variant="secondary" className="text-sm">
              {command.category}
            </Badge>
          )}
        </div>
        <p className="text-muted-foreground">{command.description}</p>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Base Command */}
        <div className="space-y-2">
          <div className="bg-slate-900 text-green-400 p-4 rounded-lg font-mono text-sm">{command.command}</div>
        </div>

        {/* Parameters */}
        {commandParameters.length > 0 && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Fill in parameters:</h3>
            {commandParameters.map((param) => (
              <div key={param.name} className="space-y-2">
                <Label htmlFor={param.name}>
                  {param.name} - {param.description}
                </Label>
                <Input
                  id={param.name}
                  placeholder={param.defaultValue || `/path/to/directory`}
                  value={parameters[param.name] || ""}
                  onChange={(e) => handleParameterChange(param.name, e.target.value)}
                />
              </div>
            ))}
          </div>
        )}

        {/* Final Command */}
        <div className="space-y-2">
          <h3 className="text-lg font-semibold">Final command:</h3>
          <div className="bg-slate-900 text-green-400 p-4 rounded-lg font-mono text-sm">{buildFinalCommand()}</div>
        </div>

        {/* Tags */}
        {command.tags && command.tags.length > 0 && (
          <div className="space-y-2">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <span>🏷️</span> Tags:
            </h3>
            <div className="flex flex-wrap gap-2">
              {command.tags.map((tag) => (
                <Badge key={tag} variant="outline">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* Export Options */}
        <div className="space-y-4">
          <Button
            onClick={exportAsWarpWorkflow}
            className="w-full bg-green-600 hover:bg-green-700 text-white"
            size="lg"
          >
            <Download className="mr-2 h-4 w-4" />
            Export Warp Workflow
          </Button>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Button onClick={exportAsShellScript} variant="outline" className="flex items-center gap-2 bg-transparent">
              <Terminal className="h-4 w-4" />
              Shell Script
            </Button>
            <Button onClick={exportAsMarkdown} variant="outline" className="flex items-center gap-2 bg-transparent">
              <FileText className="h-4 w-4" />
              Markdown
            </Button>
          </div>
        </div>

        {/* Copy Command Button */}
        <Button onClick={() => handleCopy(buildFinalCommand(), "command")} variant="secondary" className="w-full">
          <Copy className="mr-2 h-4 w-4" />
          {copied === "command" ? "Copied!" : "Copy Command"}
        </Button>
      </CardContent>
    </Card>
  )
}
