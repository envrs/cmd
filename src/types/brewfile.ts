export interface Brewfile {
  id: string
  name: string
  description?: string
  author?: string
  category?: string
  packages?: string[]
  featured?: boolean
  downloads?: number
  createdAt?: string
  updatedAt?: string
}

export interface BrewfileCategory {
  name: string
  count: number
  slug: string
}
