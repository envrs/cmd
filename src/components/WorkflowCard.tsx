"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Copy, ExternalLink, Eye, Heart } from "lucide-react"
import { useState } from "react"
import Link from "next/link"

interface WorkflowCardProps {
  workflow: {
    id: string
    slug: string
    name: string
    description: string
    command: string
    category: string
    tags: string[]
    views: number
    likes: number
    author?: string
  }
}

export function WorkflowCard({ workflow }: WorkflowCardProps) {
  const [copied, setCopied] = useState(false)

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(workflow.command)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error("Failed to copy command:", err)
    }
  }

  return (
    <Card className="group hover:shadow-lg transition-all duration-200">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-lg group-hover:text-primary transition-colors">{workflow.name}</CardTitle>
            <Badge variant="secondary" className="mt-1">
              {workflow.category}
            </Badge>
          </div>
          <Button
            size="sm"
            variant="ghost"
            className="opacity-0 group-hover:opacity-100 transition-opacity"
            onClick={copyToClipboard}
          >
            {copied ? "Copied!" : <Copy className="h-4 w-4" />}
          </Button>
        </div>
        <CardDescription className="mt-2">{workflow.description}</CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Command Display */}
        <div className="bg-slate-900 text-green-400 p-3 rounded-lg font-mono text-sm">{workflow.command}</div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1">
          {workflow.tags.slice(0, 3).map((tag) => (
            <Badge key={tag} variant="outline" className="text-xs">
              {tag}
            </Badge>
          ))}
          {workflow.tags.length > 3 && (
            <Badge variant="outline" className="text-xs">
              +{workflow.tags.length - 3}
            </Badge>
          )}
        </div>

        {/* Stats and Actions */}
        <div className="flex items-center justify-between pt-2 border-t">
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Eye className="h-3 w-3" />
              {workflow.views}
            </div>
            <div className="flex items-center gap-1">
              <Heart className="h-3 w-3" />
              {workflow.likes}
            </div>
          </div>
          <Link href={`/commands/${workflow.slug}`}>
            <Button size="sm" variant="outline">
              <ExternalLink className="h-3 w-3 mr-1" />
              Customize
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}
