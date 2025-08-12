// Simple JSON-based data store as Prisma alternative

export interface Command {
  id: string
  slug: string
  name: string
  description: string
  command: string
  category: string
  tags: string[]
  views: number
  likes: number
  parameters?: Parameter[]
  createdAt: string
  updatedAt: string
}

export interface Parameter {
  name: string
  description: string
  required: boolean
  defaultValue?: string
}

export interface Brewfile {
  id: string
  slug: string
  name: string
  description: string
  author: string
  packages: string[]
  category: string
  tags: string[]
  downloads: number
  stars: number
  featured: boolean
  createdAt: string
  updatedAt: string
}

// Mock data
let commands: Command[] = [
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
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z",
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
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z",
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
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z",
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
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z",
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
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z",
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
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z",
  },
]

let brewfiles: Brewfile[] = [
  {
    id: "1",
    slug: "web-dev-essentials",
    name: "Web Developer Essentials",
    description: "Essential tools for modern web development including Node.js, Git, and popular editors",
    author: "johndoe",
    packages: ["node", "git", "visual-studio-code", "chrome", "firefox", "yarn", "webpack"],
    category: "Web Development",
    tags: ["web", "development", "frontend"],
    downloads: 1250,
    stars: 89,
    featured: true,
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z",
  },
  {
    id: "2",
    slug: "data-science-stack",
    name: "Data Science Stack",
    description: "Complete data science environment with Python, R, Jupyter, and analysis tools",
    author: "datascientist",
    packages: ["python", "r", "jupyter", "pandas", "numpy", "matplotlib", "scipy"],
    category: "Data Science",
    tags: ["data-science", "python", "analysis"],
    downloads: 890,
    stars: 67,
    featured: false,
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z",
  },
  {
    id: "3",
    slug: "devops-toolkit",
    name: "DevOps Toolkit",
    description: "Essential DevOps tools for deployment, monitoring, and infrastructure management",
    author: "devopsmaster",
    packages: ["docker", "kubernetes", "terraform", "ansible", "prometheus", "grafana"],
    category: "DevOps",
    tags: ["devops", "deployment", "monitoring"],
    downloads: 2100,
    stars: 156,
    featured: true,
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z",
  },
]

// Data access functions
export async function getAllCommands(): Promise<Command[]> {
  return [...commands]
}

export async function getAllBrewfiles(): Promise<Brewfile[]> {
  return [...brewfiles]
}

export async function addCommands(newCommands: Command[]): Promise<void> {
  commands = [...commands, ...newCommands]
}

export async function addBrewfiles(newBrewfiles: Brewfile[]): Promise<void> {
  brewfiles = [...brewfiles, ...newBrewfiles]
}

// Legacy DataStore class for backward compatibility
export class DataStore {
  // Commands
  static async getCommands(): Promise<Command[]> {
    return getAllCommands()
  }

  static async getCommandById(id: string): Promise<Command | null> {
    const allCommands = await getAllCommands()
    return allCommands.find((cmd) => cmd.id === id || cmd.slug === id) || null
  }

  static async getCommandsByCategory(category: string): Promise<Command[]> {
    const allCommands = await getAllCommands()
    return allCommands.filter((cmd) => cmd.category.toLowerCase() === category.toLowerCase())
  }

  static async searchCommands(query: string): Promise<Command[]> {
    const allCommands = await getAllCommands()
    const lowercaseQuery = query.toLowerCase()
    return allCommands.filter(
      (cmd) =>
        cmd.name.toLowerCase().includes(lowercaseQuery) ||
        cmd.description.toLowerCase().includes(lowercaseQuery) ||
        cmd.tags.some((tag) => tag.toLowerCase().includes(lowercaseQuery)),
    )
  }

  // Brewfiles
  static async getBrewfiles(): Promise<Brewfile[]> {
    return getAllBrewfiles()
  }

  static async getBrewfileById(id: string): Promise<Brewfile | null> {
    const allBrewfiles = await getAllBrewfiles()
    return allBrewfiles.find((bf) => bf.id === id || bf.slug === id) || null
  }

  static async getBrewfilesByCategory(category: string): Promise<Brewfile[]> {
    const allBrewfiles = await getAllBrewfiles()
    return allBrewfiles.filter((bf) => bf.category.toLowerCase() === category.toLowerCase())
  }

  static async getFeaturedBrewfiles(): Promise<Brewfile[]> {
    const allBrewfiles = await getAllBrewfiles()
    return allBrewfiles.filter((bf) => bf.featured)
  }

  static async searchBrewfiles(query: string): Promise<Brewfile[]> {
    const allBrewfiles = await getAllBrewfiles()
    const lowercaseQuery = query.toLowerCase()
    return allBrewfiles.filter(
      (bf) =>
        bf.name.toLowerCase().includes(lowercaseQuery) ||
        bf.description.toLowerCase().includes(lowercaseQuery) ||
        bf.tags.some((tag) => tag.toLowerCase().includes(lowercaseQuery)) ||
        bf.packages.some((pkg) => pkg.toLowerCase().includes(lowercaseQuery)),
    )
  }

  // Categories
  static async getCommandCategories(): Promise<{ name: string; count: number; slug: string }[]> {
    const allCommands = await getAllCommands()
    const categories = new Map<string, number>()
    allCommands.forEach((cmd) => {
      const count = categories.get(cmd.category) || 0
      categories.set(cmd.category, count + 1)
    })

    return Array.from(categories.entries()).map(([name, count]) => ({
      name,
      count,
      slug: name.toLowerCase().replace(/\s+/g, "-"),
    }))
  }

  static async getBrewfileCategories(): Promise<{ name: string; count: number; slug: string }[]> {
    const allBrewfiles = await getAllBrewfiles()
    const categories = new Map<string, number>()
    allBrewfiles.forEach((bf) => {
      const count = categories.get(bf.category) || 0
      categories.set(bf.category, count + 1)
    })

    return Array.from(categories.entries()).map(([name, count]) => ({
      name,
      count,
      slug: name.toLowerCase().replace(/\s+/g, "-"),
    }))
  }
}
