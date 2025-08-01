"use client"

import { useHits } from "react-instantsearch"
import { WorkflowCard } from "../WorkflowCard"

export function CustomHits() {
  const { hits } = useHits()

  return (
    <div className="space-y-6">
      {hits.map((hit: any) => (
        <WorkflowCard
          key={hit.objectID}
          workflow={{
            id: hit.objectID,
            title: hit.title,
            description: hit.description,
            tags: hit.tags || [],
            command: hit.command,
            category: hit.category,
          }}
        />
      ))}
    </div>
  )
}
