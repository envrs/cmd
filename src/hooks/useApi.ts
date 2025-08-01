"use client"

import { useState, useEffect } from "react"
import type { ApiResponse, PaginatedResponse } from "@/types/api"

export function useApi<T>(url: string, options?: RequestInit) {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        setError(null)

        const response = await fetch(url, options)
        const result: ApiResponse<T> = await response.json()

        if (result.success) {
          setData(result.data || null)
        } else {
          setError(result.error || "An error occurred")
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred")
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [url])

  return { data, loading, error }
}

export function usePaginatedApi<T>(baseUrl: string, params?: Record<string, string>) {
  const [data, setData] = useState<T[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [hasMore, setHasMore] = useState(true)
  const [offset, setOffset] = useState(0)

  const loadMore = async () => {
    if (loading || !hasMore) return

    try {
      setLoading(true)
      setError(null)

      const searchParams = new URLSearchParams({
        ...params,
        offset: offset.toString(),
        limit: "10",
      })

      const response = await fetch(`${baseUrl}?${searchParams}`)
      const result: PaginatedResponse<T[]> = await response.json()

      if (result.success && result.data) {
        setData((prev) => (offset === 0 ? result.data! : [...prev, ...result.data!]))
        setHasMore(result.pagination?.hasMore || false)
        setOffset((prev) => prev + (result.data?.length || 0))
      } else {
        setError(result.error || "An error occurred")
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred")
    } finally {
      setLoading(false)
    }
  }

  const reset = () => {
    setData([])
    setOffset(0)
    setHasMore(true)
    setError(null)
  }

  useEffect(() => {
    reset()
    loadMore()
  }, [baseUrl, JSON.stringify(params)])

  return { data, loading, error, hasMore, loadMore, reset }
}
