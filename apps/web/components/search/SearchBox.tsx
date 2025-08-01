"use client"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Input } from "@/components/ui/input"
import { useDebounce } from "@/hooks/useDebounce"
import { cn } from "@/lib/utils"

interface SearchBoxProps {
  placeholder?: string
  defaultValue?: string
  className?: string
}

export function SearchBox({ placeholder = "Search...", defaultValue = "", className }: SearchBoxProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [search, setSearch] = useState(defaultValue)
  const debouncedSearch = useDebounce(search, 300)

  useEffect(() => {
    const params = new URLSearchParams(searchParams.toString())

    if (debouncedSearch) {
      params.set("search", debouncedSearch)
    } else {
      params.delete("search")
    }

    // Reset to first page when searching
    params.delete("page")

    router.push(`?${params.toString()}`)
  }, [debouncedSearch, router, searchParams])

  return (
    <Input
      type="text"
      placeholder={placeholder}
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className={cn("w-full", className)}
    />
  )
}
