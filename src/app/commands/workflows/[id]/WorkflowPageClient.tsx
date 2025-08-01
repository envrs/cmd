"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Copy, Check } from "lucide-react"

interface Workflow {
  id: string
  title: string
  description: string
  tags: string[]
  command: string
  category: string
  content: string
}

interface WorkflowPageClientProps {
  workflow: Workflow
}

export function WorkflowPageClient({ workflow }: WorkflowPageClientProps) {
  const [copiedCommand, setCopiedCommand] = useState<string | null>(null)

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedCommand(text)
      setTimeout(() => setCopiedCommand(null), 2000)
    } catch (err) {
      console.error("Failed to copy text: ", err)
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">{workflow.title}</h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-4">{workflow.description}</p>
          <div className="flex flex-wrap gap-2">
            {workflow.tags.map((tag) => (
              <Badge key={tag} variant="secondary">
                {tag}
              </Badge>
            ))}
          </div>
        </div>

        {/* Quick Command */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Quick Command</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between bg-gray-100 dark:bg-gray-800 rounded-lg p-4">
              <code className="text-sm font-mono">{workflow.command}</code>
              <Button size="sm" variant="outline" onClick={() => copyToClipboard(workflow.command)}>
                {copiedCommand === workflow.command ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Content */}
        <Card>
          <CardContent className="pt-6">
            <div className="prose dark:prose-invert max-w-none">
              <pre className="whitespace-pre-wrap">{workflow.content}</pre>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
