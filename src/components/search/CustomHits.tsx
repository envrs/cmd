"use client"

import { connectHits } from "react-instantsearch-dom"
import { WorkflowCard } from "../WorkflowCard"

interface Hit {
  objectID: string
  name: string
  description: string
  command: string
  category: string
  tags: string[]
  views: number
  likes: number
  slug: string
}

interface CustomHitsProps {
  hits: Hit[]
}

function CustomHits({ hits }: CustomHitsProps) {
  if (hits.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-4xl mb-4">🔍</div>
        <h3 className="text-lg font-semibold mb-2">No results found</h3>
        <p className="text-muted-foreground">Try adjusting your search terms or filters.</p>
      </div>
    )
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {hits.map((hit) => (
        <WorkflowCard
          key={hit.objectID}
          workflow={{
            id: hit.objectID,
            slug: hit.slug,
            name: hit.name,
            description: hit.description,
            command: hit.command,
            category: hit.category,
            tags: hit.tags,
            views: hit.views,
            likes: hit.likes,
          }}
        />
      ))}
    </div>
  )
}

export const ConnectedCustomHits = connectHits(CustomHits)
