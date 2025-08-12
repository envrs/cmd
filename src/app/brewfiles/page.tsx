"use client"

import { useState, useEffect, useMemo } from "react"
import { SearchBox } from "@/components/search/SearchBox"
import { SearchResults } from "@/components/search/SearchResults"
import { BulkExportButton } from "@/components/bulk-export/BulkExportButton"
import { ImportButton } from "@/components/import/ImportButton"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { X, Star } from "lucide-react"
import { getAllBrewfiles, addBrewfiles } from "@/lib/data-store"
import type { Brewfile } from "@/lib/data-store"

export default function BrewfilesPage() {
  const [brewfiles, setBrewfiles] = useState<Brewfile[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [showFeaturedOnly, setShowFeaturedOnly] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const loadBrewfiles = async () => {
      try {
        const data = await getAllBrewfiles()
        setBrewfiles(data)
      } catch (error) {
        console.error("Failed to load brewfiles:", error)
      } finally {
        setIsLoading(false)
      }
    }

    loadBrewfiles()
  }, [])

  const categories = useMemo(() => {
    const cats = Array.from(new Set(brewfiles.map((bf) => bf.category)))
    return cats.sort()
  }, [brewfiles])

  const filteredBrewfiles = useMemo(() => {
    let filtered = brewfiles

    // Apply search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(
        (brewfile) =>
          brewfile.name.toLowerCase().includes(query) ||
          brewfile.description.toLowerCase().includes(query) ||
          brewfile.author.toLowerCase().includes(query) ||
          brewfile.packages.some((pkg) => pkg.toLowerCase().includes(query)) ||
          brewfile.tags.some((tag) => tag.toLowerCase().includes(query)),
      )
    }

    // Apply category filter
    if (selectedCategory) {
      filtered = filtered.filter((brewfile) => brewfile.category === selectedCategory)
    }

    // Apply featured filter
    if (showFeaturedOnly) {
      filtered = filtered.filter((brewfile) => brewfile.featured)
    }

    return filtered
  }, [brewfiles, searchQuery, selectedCategory, showFeaturedOnly])

  const handleCategoryClick = (category: string) => {
    setSelectedCategory(selectedCategory === category ? null : category)
  }

  const clearFilters = () => {
    setSearchQuery("")
    setSelectedCategory(null)
    setShowFeaturedOnly(false)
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
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Brewfiles</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Curated collections of Homebrew packages for different development setups
            </p>
          </div>
          <div className="flex items-center gap-2">
            <ImportButton
              type="brewfiles"
              onImportComplete={async (data) => {
                if (data.brewfiles) {
                  await addBrewfiles(data.brewfiles)
                  // Refresh the brewfiles list
                  const updatedBrewfiles = await getAllBrewfiles()
                  setBrewfiles(updatedBrewfiles)
                }
              }}
              className="hidden sm:flex"
            />
            <BulkExportButton
              type="brewfiles"
              brewfiles={brewfiles}
              filteredBrewfiles={filteredBrewfiles}
              className="hidden sm:flex"
            />
          </div>
        </div>

        {/* Search */}
        <SearchBox onSearch={setSearchQuery} placeholder="Search brewfiles..." />

        {/* Filters */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300">Filters</h3>
            {(selectedCategory || searchQuery || showFeaturedOnly) && (
              <Button variant="ghost" size="sm" onClick={clearFilters}>
                <X className="w-4 h-4 mr-1" />
                Clear filters
              </Button>
            )}
          </div>

          {/* Featured Toggle */}
          <div className="flex items-center gap-2">
            <Badge
              variant={showFeaturedOnly ? "default" : "secondary"}
              className="cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-700"
              onClick={() => setShowFeaturedOnly(!showFeaturedOnly)}
            >
              <Star className="w-3 h-3 mr-1" />
              Featured Only
            </Badge>
          </div>

          {/* Categories */}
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
        {(searchQuery || selectedCategory || showFeaturedOnly) && (
          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
            <span>Active filters:</span>
            {searchQuery && <Badge variant="outline">Search: "{searchQuery}"</Badge>}
            {selectedCategory && <Badge variant="outline">Category: {selectedCategory}</Badge>}
            {showFeaturedOnly && <Badge variant="outline">Featured Only</Badge>}
          </div>
        )}

        {/* Mobile Export Button */}
        <div className="sm:hidden space-y-2">
          <ImportButton
            type="brewfiles"
            onImportComplete={async (data) => {
              if (data.brewfiles) {
                await addBrewfiles(data.brewfiles)
                const updatedBrewfiles = await getAllBrewfiles()
                setBrewfiles(updatedBrewfiles)
              }
            }}
            className="w-full"
          />
          <BulkExportButton
            type="brewfiles"
            brewfiles={brewfiles}
            filteredBrewfiles={filteredBrewfiles}
            className="w-full"
          />
        </div>

        {/* Results */}
        <SearchResults commands={[]} brewfiles={filteredBrewfiles} query={searchQuery} isLoading={false} />
      </div>
    </div>
  )
}
