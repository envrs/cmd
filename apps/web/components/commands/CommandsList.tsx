"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ChevronRight, Copy, Check } from "lucide-react"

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
      console.error("Failed to copy text: ", err)
    }
  }

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <Card key={i} className="animate-pulse">
            <CardHeader>
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
              <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
            </CardHeader>
            <CardContent>
              <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded mb-4"></div>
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
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {commands.map((command) => (
        <Card key={command.id} className="hover:shadow-lg transition-shadow">
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-semibold text-lg text-gray-900 dark:text-white">{command.name}</h3>
                <Badge variant="secondary" className="mt-1">
                  {command.category.name}
                </Badge>
              </div>
              <div className="flex gap-1">
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => copyToClipboard(command.command, command.id)}
                  className="h-8 w-8 p-0"
                >
                  {copiedId === command.id ? (
                    <Check className="w-4 h-4 text-green-500" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </Button>
              </div>
            </div>

            {command.description && (
              <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">{command.description}</p>
            )}
          </CardHeader>

          <CardContent className="space-y-4">
            <div className="bg-gray-900 dark:bg-gray-950 rounded-lg p-3">
              <code className="text-green-400 font-mono text-sm break-all">{command.command}</code>
            </div>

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

            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                <span>{command.views} views</span>
                <span>{command.likes} likes</span>
              </div>

              <Link href={`/commands/${command.slug}`}>
                <Button size="sm" variant="ghost" className="gap-1">
                  Details
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
