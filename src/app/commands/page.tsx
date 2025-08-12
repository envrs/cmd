"use client"

import { useState, useEffect, useMemo } from "react"
import { SearchBox } from "@/components/search/SearchBox"
import { SearchResults } from "@/components/search/SearchResults"
import { BulkExportButton } from "@/components/bulk-export/BulkExportButton"
import { ImportButton } from "@/components/import/ImportButton"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"
import { getAllCommands, addCommands } from "@/lib/data-store"
import type { Command } from "@/lib/data-store"

export default function CommandsPage() {
  const [commands, setCommands] = useState<Command[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const loadCommands = async () => {
      try {
        const data = await getAllCommands()
        setCommands(data)
      } catch (error) {
        console.error("Failed to load commands:", error)
      } finally {
        setIsLoading(false)
      }
    }

    loadCommands()
  }, [])

  const categories = useMemo(() => {
    const cats = Array.from(new Set(commands.map((cmd) => cmd.category)))
    return cats.sort()
  }, [commands])

  const filteredCommands = useMemo(() => {
    let filtered = commands

    // Apply search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(
        (command) =>
          command.name.toLowerCase().includes(query) ||
          command.description.toLowerCase().includes(query) ||
          command.command.toLowerCase().includes(query) ||
          command.tags.some((tag) => tag.toLowerCase().includes(query)),
      )
    }

    // Apply category filter
    if (selectedCategory) {
      filtered = filtered.filter((command) => command.category === selectedCategory)
    }

    return filtered
  }, [commands, searchQuery, selectedCategory])

  const handleCategoryClick = (category: string) => {
    setSelectedCategory(selectedCategory === category ? null : category)
  }

  const clearFilters = () => {
    setSearchQuery("")
    setSelectedCategory(null)
  }

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-gray-200 rounded w-1/4"></div>
          <div className="h-10 bg-gray-200 rounded"></div>
          <div className="flex gap-2">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-6 bg-gray-200 rounded w-16"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Commands</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Discover and export useful command-line tools and scripts
            </p>
          </div>
          <div className="flex items-center gap-2">
            <ImportButton
              type="commands"
              onImportComplete={async (data) => {
                if (data.commands) {
                  await addCommands(data.commands)
                  // Refresh the commands list
                  const updatedCommands = await getAllCommands()
                  setCommands(updatedCommands)
                }
              }}
              className="hidden sm:flex"
            />
            <BulkExportButton
              type="commands"
              commands={commands}
              filteredCommands={filteredCommands}
              className="hidden sm:flex"
            />
          </div>
        </div>

        {/* Search */}
        <SearchBox onSearch={setSearchQuery} placeholder="Search commands..." />

        {/* Categories */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300">Categories</h3>
            {(selectedCategory || searchQuery) && (
              <Button variant="ghost" size="sm" onClick={clearFilters}>
                <X className="w-4 h-4 mr-1" />
                Clear filters
              </Button>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Badge
                key={category}
                variant={selectedCategory === category ? "default" : "secondary"}
                className="cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-700"
                onClick={() => handleCategoryClick(category)}
              >
                {category}
              </Badge>
            ))}
          </div>
        </div>

        {/* Active Filters */}
        {(searchQuery || selectedCategory) && (
          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
            <span>Active filters:</span>
            {searchQuery && <Badge variant="outline">Search: "{searchQuery}"</Badge>}
            {selectedCategory && <Badge variant="outline">Category: {selectedCategory}</Badge>}
          </div>
        )}

        {/* Mobile Export Button */}
        <div className="sm:hidden space-y-2">
          <ImportButton
            type="commands"
            onImportComplete={async (data) => {
              if (data.commands) {
                await addCommands(data.commands)
                const updatedCommands = await getAllCommands()
                setCommands(updatedCommands)
              }
            }}
            className="w-full"
          />
          <BulkExportButton
            type="commands"
            commands={commands}
            filteredCommands={filteredCommands}
            className="w-full"
          />
        </div>

        {/* Results */}
        <SearchResults commands={filteredCommands} brewfiles={[]} query={searchQuery} isLoading={false} />
      </div>
    </div>
  )
}
