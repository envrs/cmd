import { NextResponse } from "next/server"
import { DataStore } from "@/lib/data-store"

// Mock commands data
const mockCommands = [
  {
    id: "1",
    slug: "list-files",
    name: "List Files",
    description: "List all files in the current directory with detailed information",
    command: "ls -la",
    category: "File System",
    tags: ["files", "directory", "list"],
    views: 1250,
    likes: 89,
    parameters: [
      {
        name: "path",
        description: "Optional path to list (defaults to current directory)",
        required: false,
        defaultValue: "",
      },
    ],
  },
  {
    id: "2",
    slug: "git-status",
    name: "Git Status",
    description: "Show the working tree status",
    command: "git status",
    category: "Git",
    tags: ["git", "status", "version-control"],
    views: 2100,
    likes: 156,
  },
  {
    id: "3",
    slug: "find-files",
    name: "Find Files",
    description: "Find files by name pattern",
    command: "find . -name",
    category: "File System",
    tags: ["find", "search", "files"],
    views: 890,
    likes: 67,
    parameters: [
      {
        name: "pattern",
        description: "File name pattern to search for",
        required: true,
        defaultValue: "*.txt",
      },
    ],
  },
  {
    id: "4",
    slug: "docker-ps",
    name: "Docker Processes",
    description: "List running Docker containers",
    command: "docker ps",
    category: "Docker",
    tags: ["docker", "containers", "processes"],
    views: 1560,
    likes: 123,
  },
  {
    id: "5",
    slug: "npm-install",
    name: "NPM Install",
    description: "Install npm dependencies",
    command: "npm install",
    category: "Node.js",
    tags: ["npm", "install", "dependencies"],
    views: 3200,
    likes: 245,
  },
  {
    id: "6",
    slug: "grep-search",
    name: "Grep Search",
    description: "Search for text patterns in files",
    command: "grep -r",
    category: "Text Processing",
    tags: ["grep", "search", "text"],
    views: 1100,
    likes: 78,
    parameters: [
      {
        name: "pattern",
        description: "Text pattern to search for",
        required: true,
        defaultValue: "TODO",
      },
      {
        name: "path",
        description: "Path to search in",
        required: false,
        defaultValue: ".",
      },
    ],
  },
]

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get("category")
    const search = searchParams.get("search")

    let commands

    if (search) {
      commands = await DataStore.searchCommands(search)
    } else if (category) {
      commands = await DataStore.getCommandsByCategory(category)
    } else {
      commands = await DataStore.getCommands()
    }

    return NextResponse.json({
      success: true,
      data: commands,
    })
  } catch (error) {
    console.error("Error fetching commands:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch commands" }, { status: 500 })
  }
}
