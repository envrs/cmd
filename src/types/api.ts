export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface PaginatedResponse<T = any> extends ApiResponse<T> {
  pagination?: {
    total: number
    limit?: number
    offset: number
    hasMore: boolean
  }
}

export interface SearchResponse<T = any> extends ApiResponse<T> {
  query: string
  total: number
}
