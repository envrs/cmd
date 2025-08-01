"use client"

import { useState } from "react"
import { Copy } from "./icons/copy"
import { Github } from "./icons/github"

interface WorkflowCardProps {
  title: string
  description: string
  command: string
  tags: string[]
  githubUrl?: string
}

export default function WorkflowCard({ title, description, command, tags, githubUrl }: WorkflowCardProps) {
  const [copied, setCopied] = useState(false)

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(command)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error("Failed to copy text: ", err)
    }
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">{title}</h3>
        <div className="flex gap-2">
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors"
            >
              <Github className="w-5 h-5" />
            </a>
          )}
          <button
            onClick={copyToClipboard}
            className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors"
            title="Copy command"
          >
            <Copy className="w-5 h-5" />
          </button>
        </div>
      </div>

      <p className="text-gray-600 dark:text-gray-300 mb-4">{description}</p>

      <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4 mb-4">
        <code className="text-sm font-mono text-gray-800 dark:text-gray-200 break-all">{command}</code>
      </div>

      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-sm rounded-full"
          >
            {tag}
          </span>
        ))}
      </div>

      {copied && <div className="mt-2 text-green-600 dark:text-green-400 text-sm">Copied to clipboard!</div>}
    </div>
  )
}
