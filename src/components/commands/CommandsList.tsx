"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Copy, Eye, Heart, ExternalLink } from "lucide-react"

interface Command {
  id: string
  slug: string
  name: string
  description: string
  command: string
  category: string
  tags: string[]
  views: number
  likes: number
}

export function CommandsList() {
  const [commands, setCommands] = useState<Command[]>([])
  const [loading, setLoading] = useState(true)
  const [copiedId, setCopiedId] = useState<string | null>(null)

  useEffect(() => {
    fetchCommands()
  }, [])

  const fetchCommands = async () => {
    try {
      const response = await fetch("/api/commands")
      const data = await response.json()
      if (data.success) {
        setCommands(data.data)
      }
    } catch (error) {
      console.error("Error fetching commands:", error)
    } finally {
      setLoading(false)
    }
  }

  const copyCommand = async (command: string, id: string) => {
    try {
      await navigator.clipboard.writeText(command)
      setCopiedId(id)
      setTimeout(() => setCopiedId(null), 2000)
    } catch (error) {
      console.error("Failed to copy command:", error)
    }
  }

  if (loading) {
    return (
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <Card key={i} className="animate-pulse">
            <CardHeader>
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
              <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
            </CardHeader>
            <CardContent>
              <div className="h-10 bg-gray-900 dark:bg-gray-800 rounded mb-4"></div>
              <div className="flex gap-2">
                <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-16"></div>
                <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-20"></div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {commands.map((command) => (
        <Card key={command.id} className="group hover:shadow-lg transition-all duration-300">
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <CardTitle className="text-lg font-semibold mb-1 group-hover:text-primary transition-colors">
                  {command.name}
                </CardTitle>
                <Badge variant="secondary" className="text-xs">
                  {command.category}
                </Badge>
              </div>
              <Link href={`/commands/${command.slug}`}>
                <Button size="sm" variant="ghost" className="opacity-0 group-hover:opacity-100 transition-opacity">
                  <ExternalLink className="w-4 h-4" />
                </Button>
              </Link>
            </div>
            <p className="text-sm text-muted-foreground mt-2">{command.description}</p>
          </CardHeader>

          <CardContent className="space-y-4">
            {/* Command */}
            <div className="relative">
              <div className="bg-gray-900 dark:bg-gray-950 rounded-lg p-3 pr-12">
                <code className="text-green-400 font-mono text-sm">{command.command}</code>
              </div>
              <Button
                size="sm"
                variant="ghost"
                className="absolute top-1 right-1 h-8 w-8 p-0"
                onClick={() => copyCommand(command.command, command.id)}
              >
                {copiedId === command.id ? (
                  <span className="text-green-500 text-xs">✓</span>
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </Button>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-1">
              {command.tags.slice(0, 3).map((tag) => (
                <Badge key={tag} variant="outline" className="text-xs">
                  {tag}
                </Badge>
              ))}
              {command.tags.length > 3 && (
                <Badge variant="outline" className="text-xs">
                  +{command.tags.length - 3}
                </Badge>
              )}
            </div>

            {/* Stats */}
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                  <Eye className="w-4 h-4" />
                  <span>{command.views}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Heart className="w-4 h-4" />
                  <span>{command.likes}</span>
                </div>
              </div>
              <Link href={`/commands/${command.slug}`}>
                <Button size="sm" variant="outline">
                  Customize
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
