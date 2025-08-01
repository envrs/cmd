"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Copy, Download, Terminal, FileText, ChevronRight } from "lucide-react"

interface Parameter {
  name: string
  description: string
  required: boolean
  defaultValue?: string
}

interface CommandExportCardProps {
  command: {
    id: string
    slug: string
    name: string
    description: string
    command: string
    category: string
    tags: string[]
    parameters?: Parameter[]
  }
}

export function CommandExportCard({ command }: CommandExportCardProps) {
  const [parameters, setParameters] = useState<Record<string, string>>({})
  const [copied, setCopied] = useState(false)

  // Default parameters for demonstration
  const commandParameters: Parameter[] = command.parameters || [
    {
      name: "path",
      description: "Optional path to list (defaults to current directory)",
      required: false,
      defaultValue: "",
    },
  ]

  const updateParameter = (name: string, value: string) => {
    setParameters((prev) => ({ ...prev, [name]: value }))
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

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(buildFinalCommand())
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error("Failed to copy:", err)
    }
  }

  const exportWarpWorkflow = () => {
    const workflow = {
      name: command.name,
      description: command.description,
      command: buildFinalCommand(),
      tags: command.tags,
    }

    const blob = new Blob([JSON.stringify(workflow, null, 2)], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${command.slug}.warp-workflow.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const exportShellScript = () => {
    const script = `#!/bin/bash
# ${command.name}
# ${command.description}

${buildFinalCommand()}
`

    const blob = new Blob([script], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${command.slug}.sh`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const exportMarkdown = () => {
    const markdown = `# ${command.name}

**Category:** ${command.category}

## Description
${command.description}

## Command
\`\`\`bash
${buildFinalCommand()}
\`\`\`

## Tags
${command.tags.map((tag) => `\`${tag}\``).join(", ")}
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
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gray-100 dark:bg-gray-800 rounded-lg">
              <ChevronRight className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            </div>
            <div>
              <CardTitle className="text-2xl font-bold text-gray-900 dark:text-white">{command.name}</CardTitle>
              <Badge variant="secondary" className="mt-1">
                {command.category}
              </Badge>
            </div>
          </div>
        </div>
        <p className="text-gray-600 dark:text-gray-300 mt-4">{command.description}</p>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Base Command */}
        <div className="space-y-2">
          <div className="bg-gray-900 dark:bg-gray-950 rounded-lg p-4">
            <code className="text-green-400 font-mono text-sm">{command.command}</code>
          </div>
        </div>

        {/* Parameters */}
        {commandParameters.length > 0 && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Fill in parameters:</h3>
            {commandParameters.map((param) => (
              <div key={param.name} className="space-y-2">
                <Label htmlFor={param.name} className="text-sm font-medium">
                  <span className="text-gray-700 dark:text-gray-300">{param.name}</span>
                  {param.required && <span className="text-red-500 ml-1">*</span>}
                  <span className="text-gray-500 dark:text-gray-400 ml-2">- {param.description}</span>
                </Label>
                <Input
                  id={param.name}
                  placeholder={param.defaultValue || "/path/to/directory"}
                  value={parameters[param.name] || ""}
                  onChange={(e) => updateParameter(param.name, e.target.value)}
                  className="font-mono"
                />
              </div>
            ))}
          </div>
        )}

        {/* Final Command */}
        <div className="space-y-2">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Final command:</h3>
          <div className="relative">
            <div className="bg-gray-900 dark:bg-gray-950 rounded-lg p-4 pr-12">
              <code className="text-green-400 font-mono text-sm break-all">{buildFinalCommand()}</code>
            </div>
            <Button size="sm" variant="ghost" className="absolute top-2 right-2 h-8 w-8 p-0" onClick={copyToClipboard}>
              {copied ? <span className="text-green-500 text-xs">✓</span> : <Copy className="w-4 h-4" />}
            </Button>
          </div>
        </div>

        {/* Tags */}
        {command.tags.length > 0 && (
          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
              <span className="text-gray-500">🏷️</span>
              Tags:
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
        <div className="space-y-4 pt-4 border-t border-gray-200 dark:border-gray-700">
          <Button onClick={exportWarpWorkflow} className="w-full bg-green-600 hover:bg-green-700 text-white" size="lg">
            <Download className="w-4 h-4 mr-2" />
            Export Warp Workflow
          </Button>

          <div className="grid grid-cols-2 gap-4">
            <Button
              onClick={exportShellScript}
              variant="outline"
              className="flex items-center justify-center gap-2 bg-transparent"
            >
              <Terminal className="w-4 h-4" />
              Shell Script
            </Button>
            <Button
              onClick={exportMarkdown}
              variant="outline"
              className="flex items-center justify-center gap-2 bg-transparent"
            >
              <FileText className="w-4 h-4" />
              Markdown
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
