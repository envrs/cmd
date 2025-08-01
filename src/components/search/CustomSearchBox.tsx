"use client"

import { connectSearchBox } from "react-instantsearch-dom"
import { Input } from "@/components/ui/input"
import { Search, X } from "lucide-react"
import { Button } from "@/components/ui/button"

interface CustomSearchBoxProps {
  currentRefinement: string
  refine: (value: string) => void
  placeholder?: string
}

function CustomSearchBox({ currentRefinement, refine, placeholder = "Search commands..." }: CustomSearchBoxProps) {
  return (
    <div className="relative">
      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
      <Input
        type="text"
        placeholder={placeholder}
        value={currentRefinement}
        onChange={(e) => refine(e.target.value)}
        className="pl-10 pr-10"
      />
      {currentRefinement && (
        <Button
          variant="ghost"
          size="sm"
          className="absolute right-1 top-1/2 transform -translate-y-1/2 h-8 w-8 p-0"
          onClick={() => refine("")}
        >
          <X className="h-4 w-4" />
        </Button>
      )}
    </div>
  )
}

export const ConnectedCustomSearchBox = connectSearchBox(CustomSearchBox)
