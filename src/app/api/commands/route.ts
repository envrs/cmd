import { NextResponse } from "next/server"

// Mock data for demonstration
const mockCommands = [
  {
    id: "1",
    slug: "list-directory-contents",
    name: "List Directory Contents",
    description: "Display detailed information about files and directories in the current location",
    command: "ls -la",
    category: "File System",
    tags: ["filesystem", "directory", "list"],
    views: 1250,
    likes: 89,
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
    slug: "docker-ps",
    name: "List Docker Containers",
    description: "List all running Docker containers",
    command: "docker ps",
    category: "Docker",
    tags: ["docker", "containers", "devops"],
    views: 890,
    likes: 67,
  },
  {
    id: "4",
    slug: "npm-install",
    name: "Install NPM Dependencies",
    description: "Install all dependencies listed in package.json",
    command: "npm install",
    category: "Node.js",
    tags: ["npm", "nodejs", "dependencies"],
    views: 3200,
    likes: 245,
  },
  {
    id: "5",
    slug: "find-files",
    name: "Find Files by Name",
    description: "Search for files by name pattern",
    command: "find . -name",
    category: "File System",
    tags: ["find", "search", "files"],
    views: 1800,
    likes: 134,
  },
  {
    id: "6",
    slug: "grep-search",
    name: "Search Text in Files",
    description: "Search for text patterns in files",
    command: "grep -r",
    category: "Text Processing",
    tags: ["grep", "search", "text"],
    views: 1650,
    likes: 112,
  },
]

export async function GET() {
  try {
    return NextResponse.json({
      success: true,
      data: mockCommands,
      pagination: {
        total: mockCommands.length,
        limit: 20,
        offset: 0,
        hasMore: false,
      },
    })
  } catch (error) {
    console.error("Error fetching commands:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch commands" }, { status: 500 })
  }
}
