"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { ChevronRight, Download, FileText, Terminal, Copy, Check } from "lucide-react"

interface CommandArgument {
  name: string
  description?: string
  defaultValue?: string
  required?: boolean
  type?: "string" | "number" | "boolean" | "path"
}

interface Command {
  id: string
  slug: string
  name: string
  description?: string
  command: string
  tags: string[]
  category: {
    name: string
  }
  arguments?: CommandArgument[]
}

interface CommandExportCardProps {
  command: Command
}

export function CommandExportCard({ command }: CommandExportCardProps) {
  const [parameters, setParameters] = useState<Record<string, string>>({})
  const [finalCommand, setFinalCommand] = useState(command.command)
  const [copied, setCopied] = useState(false)

  // Parse command arguments from the command string or use provided arguments
  const commandArguments: CommandArgument[] = command.arguments || [
    {
      name: "path",
      description: "Optional path to list (defaults to current directory)",
      defaultValue: "",
      required: false,
      type: "path",
    },
  ]

  useEffect(() => {
    // Build final command with parameters
    let builtCommand = command.command

    Object.entries(parameters).forEach(([key, value]) => {
      if (value.trim()) {
        builtCommand += ` ${value}`
      }
    })

    setFinalCommand(builtCommand)
  }, [parameters, command.command])

  const handleParameterChange = (name: string, value: string) => {
    setParameters((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error("Failed to copy text: ", err)
    }
  }

  const exportAsWarpWorkflow = () => {
    const workflow = {
      name: command.name,
      description: command.description,
      command: finalCommand,
      tags: command.tags,
      arguments: commandArguments,
    }

    const blob = new Blob([JSON.stringify(workflow, null, 2)], {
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
    const script = `#!/bin/bash
# ${command.name}
# ${command.description || ""}

${finalCommand}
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

  const exportAsMarkdown = () => {
    const markdown = `# ${command.name}

${command.description || ""}

## Command

\`\`\`bash
${finalCommand}
\`\`\`

## Parameters

${commandArguments
  .map(
    (arg) => `- **${arg.name}**: ${arg.description || "No description"} ${arg.required ? "(Required)" : "(Optional)"}`,
  )
  .join("\n")}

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
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{command.name}</h1>
              <Badge variant="secondary" className="mt-1">
                {command.category.name}
              </Badge>
            </div>
          </div>
        </div>

        {command.description && <p className="text-gray-600 dark:text-gray-300 mt-4">{command.description}</p>}
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Base Command */}
        <div className="space-y-2">
          <div className="bg-gray-900 dark:bg-gray-950 rounded-lg p-4">
            <code className="text-green-400 font-mono text-sm">{command.command}</code>
          </div>
        </div>

        {/* Parameters Section */}
        {commandArguments.length > 0 && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Fill in parameters:</h3>

            {commandArguments.map((arg) => (
              <div key={arg.name} className="space-y-2">
                <Label htmlFor={arg.name} className="text-sm font-medium">
                  <span className="text-gray-700 dark:text-gray-300">{arg.name}</span>
                  {arg.required && <span className="text-red-500 ml-1">*</span>}
                  {arg.description && (
                    <span className="text-gray-500 dark:text-gray-400 ml-2">- {arg.description}</span>
                  )}
                </Label>
                <Input
                  id={arg.name}
                  type={arg.type === "number" ? "number" : "text"}
                  placeholder={arg.defaultValue || `/path/to/${arg.name}`}
                  value={parameters[arg.name] || ""}
                  onChange={(e) => handleParameterChange(arg.name, e.target.value)}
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
              <code className="text-green-400 font-mono text-sm break-all">{finalCommand}</code>
            </div>
            <Button
              size="sm"
              variant="ghost"
              className="absolute top-2 right-2 h-8 w-8 p-0"
              onClick={() => copyToClipboard(finalCommand)}
            >
              {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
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
          <Button
            onClick={exportAsWarpWorkflow}
            className="w-full bg-green-600 hover:bg-green-700 text-white"
            size="lg"
          >
            <Download className="w-4 h-4 mr-2" />
            Export Warp Workflow
          </Button>

          <div className="grid grid-cols-2 gap-4">
            <Button
              onClick={exportAsShellScript}
              variant="outline"
              className="flex items-center justify-center gap-2 bg-transparent"
            >
              <Terminal className="w-4 h-4" />
              Shell Script
            </Button>
            <Button
              onClick={exportAsMarkdown}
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
