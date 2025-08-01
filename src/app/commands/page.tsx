"use client"

import { useState } from "react"
import { WorkflowCard } from "@/components/WorkflowCard"
import { Layout } from "@/components/layout"

// Mock data for development
const mockWorkflows = [
  {
    id: "git-basics",
    title: "Git Basics",
    description: "Essential Git commands for version control",
    tags: ["git", "version-control", "basics"],
    command: "git status",
    category: "git",
  },
  {
    id: "docker-commands",
    title: "Docker Commands",
    description: "Common Docker commands for container management",
    tags: ["docker", "containers", "devops"],
    command: "docker ps",
    category: "docker",
  },
  {
    id: "npm-scripts",
    title: "NPM Scripts",
    description: "Useful NPM commands for package management",
    tags: ["npm", "node", "javascript"],
    command: "npm install",
    category: "node",
  },
]

export default function CommandsPage() {
  const [searchQuery, setSearchQuery] = useState("")

  // Filter workflows based on search query
  const filteredWorkflows = mockWorkflows.filter(
    (workflow) =>
      workflow.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      workflow.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      workflow.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase())),
  )

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Commands</h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">Find commands at the speed of thought</p>
        </div>

        {/* Search */}
        <div className="mb-8">
          <div className="max-w-2xl">
            <input
              type="text"
              placeholder="Search commands..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-3 text-lg border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:border-gray-600 dark:bg-gray-800 dark:text-white"
            />
          </div>
        </div>

        {/* Results */}
        <div className="grid gap-6">
          {filteredWorkflows.length > 0 ? (
            filteredWorkflows.map((workflow) => <WorkflowCard key={workflow.id} workflow={workflow} />)
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500 dark:text-gray-400">No commands found matching your search.</p>
            </div>
          )}
        </div>
      </div>
    </Layout>
  )
}
