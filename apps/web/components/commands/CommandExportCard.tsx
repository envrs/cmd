"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { CopyIcon } from "@/components/icons/copy"
import { DownloadIcon } from "@/components/icons/download"
import { CodeIcon } from "@/components/icons/code"
import { FileTextIcon } from "@/components/icons/file-text"
import { copyToClipboard } from "@/lib/utils"

interface Parameter {
  name: string
  description: string
  required: boolean
  defaultValue?: string
}

interface CommandExportCardProps {
  command: {
    id: string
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

  // Parse parameters from command string or use provided parameters
  const commandParameters = command.parameters || parseParameters(command.command)

  const updateParameter = (name: string, value: string) => {
    setParameters((prev) => ({ ...prev, [name]: value }))
  }

  const buildFinalCommand = () => {
    let finalCommand = command.command

    commandParameters.forEach((param) => {
      const value = parameters[param.name] || param.defaultValue || ""
      if (value) {
        finalCommand = finalCommand.replace(`{${param.name}}`, value)
      }
    })

    return finalCommand
  }

  const handleCopy = async () => {
    await copyToClipboard(buildFinalCommand())
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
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
    a.download = `${command.name.toLowerCase().replace(/\s+/g, "-")}.json`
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
    a.download = `${command.name.toLowerCase().replace(/\s+/g, "-")}.sh`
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
    a.download = `${command.name.toLowerCase().replace(/\s+/g, "-")}.md`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-4">
        <div className="flex-1">
          <CardTitle className="text-2xl font-bold mb-2">{command.name}</CardTitle>
          <Badge variant="secondary" className="mb-3">
            {command.category}
          </Badge>
          <p className="text-muted-foreground">{command.description}</p>
        </div>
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
                  {!param.required && " (optional)"}
                </Label>
                <Input
                  id={param.name}
                  placeholder={param.defaultValue || `Enter ${param.name}`}
                  value={parameters[param.name] || ""}
                  onChange={(e) => updateParameter(param.name, e.target.value)}
                />
              </div>
            ))}
          </div>
        )}

        {/* Final Command */}
        <div className="space-y-2">
          <h3 className="text-lg font-semibold">Final command:</h3>
          <div className="bg-slate-900 text-green-400 p-4 rounded-lg font-mono text-sm relative">
            {buildFinalCommand()}
            <Button
              size="sm"
              variant="ghost"
              className="absolute top-2 right-2 h-8 w-8 p-0 text-green-400 hover:text-green-300"
              onClick={handleCopy}
            >
              <CopyIcon />
            </Button>
          </div>
          {copied && <p className="text-sm text-green-600">Copied to clipboard!</p>}
        </div>

        {/* Tags */}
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

        {/* Export Options */}
        <div className="space-y-4 pt-4 border-t">
          <Button onClick={exportWarpWorkflow} className="w-full bg-green-600 hover:bg-green-700 text-white" size="lg">
            <DownloadIcon className="mr-2 h-4 w-4" />
            Export Warp Workflow
          </Button>

          <div className="grid grid-cols-2 gap-4">
            <Button onClick={exportShellScript} variant="outline" className="flex items-center gap-2 bg-transparent">
              <CodeIcon className="h-4 w-4" />
              Shell Script
            </Button>
            <Button onClick={exportMarkdown} variant="outline" className="flex items-center gap-2 bg-transparent">
              <FileTextIcon className="h-4 w-4" />
              Markdown
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function parseParameters(command: string): Parameter[] {
  const paramRegex = /\{(\w+)\}/g
  const matches = [...command.matchAll(paramRegex)]

  return matches.map((match) => ({
    name: match[1],
    description: `Optional ${match[1]} parameter`,
    required: false,
    defaultValue: match[1] === "path" ? "/path/to/directory" : "",
  }))
}
