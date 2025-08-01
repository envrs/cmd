"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Copy, ExternalLink, Heart, Eye } from "lucide-react"

interface Command {
  id: string
  slug: string
  name: string
  description: string
  command: string
  tags: string[]
  views: number
  likes: number
  category: {
    name: string
  }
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
      setCommands(data.data || [])
    } catch (error) {
      console.error("Failed to fetch commands:", error)
    } finally {
      setLoading(false)
    }
  }

  const copyToClipboard = async (command: string, id: string) => {
    try {
      await navigator.clipboard.writeText(command)
      setCopiedId(id)
      setTimeout(() => setCopiedId(null), 2000)
    } catch (err) {
      console.error("Failed to copy command:", err)
    }
  }

  if (loading) {
    return <div className="text-center py-8">Loading commands...</div>
  }

  if (commands.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 dark:text-gray-400 text-lg">No commands found.</p>
      </div>
    )
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {commands.map((command) => (
        <Card key={command.id} className="group hover:shadow-lg transition-shadow">
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white line-clamp-2">
                  {command.name}
                </CardTitle>
                <Badge variant="secondary" className="mt-2">
                  {command.category.name}
                </Badge>
              </div>
            </div>
            {command.description && (
              <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-2 mt-2">{command.description}</p>
            )}
          </CardHeader>

          <CardContent className="space-y-4">
            {/* Command Display */}
            <div className="relative">
              <div className="bg-gray-900 dark:bg-gray-950 rounded-lg p-3 pr-12">
                <code className="text-green-400 font-mono text-sm break-all">{command.command}</code>
              </div>
              <Button
                size="sm"
                variant="ghost"
                className="absolute top-2 right-2 h-8 w-8 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={() => copyToClipboard(command.command, command.id)}
              >
                {copiedId === command.id ? (
                  <span className="text-green-500 text-xs">✓</span>
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </Button>
            </div>

            {/* Tags */}
            {command.tags.length > 0 && (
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
            )}

            {/* Stats and Actions */}
            <div className="flex items-center justify-between pt-2 border-t border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                <div className="flex items-center gap-1">
                  <Eye className="w-4 h-4" />
                  {command.views}
                </div>
                <div className="flex items-center gap-1">
                  <Heart className="w-4 h-4" />
                  {command.likes}
                </div>
              </div>
              <Link href={`/commands/${command.slug}`}>
                <Button size="sm" variant="outline" className="h-8 bg-transparent">
                  <ExternalLink className="w-3 h-3 mr-1" />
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
