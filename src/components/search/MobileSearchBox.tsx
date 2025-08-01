"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, X } from "lucide-react"

interface MobileSearchBoxProps {
  onSearch: (query: string) => void
  placeholder?: string
}

export function MobileSearchBox({ onSearch, placeholder = "Search..." }: MobileSearchBoxProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [query, setQuery] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSearch(query)
    setIsOpen(false)
  }

  const handleClear = () => {
    setQuery("")
    onSearch("")
    setIsOpen(false)
  }

  return (
    <div className="md:hidden">
      {!isOpen ? (
        <Button variant="ghost" size="sm" onClick={() => setIsOpen(true)} className="w-9 h-9 p-0">
          <Search className="h-4 w-4" />
        </Button>
      ) : (
        <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm">
          <div className="container mx-auto px-4 py-4">
            <form onSubmit={handleSubmit} className="flex items-center gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  type="text"
                  placeholder={placeholder}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="pl-10"
                  autoFocus
                />
              </div>
              <Button type="submit" size="sm">
                Search
              </Button>
              <Button type="button" variant="ghost" size="sm" onClick={handleClear} className="w-9 h-9 p-0">
                <X className="h-4 w-4" />
              </Button>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
