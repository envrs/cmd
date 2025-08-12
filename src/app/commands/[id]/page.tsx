import { CommandExportCard } from "@/components/commands/CommandExportCard"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { notFound } from "next/navigation"

// Mock command data
const mockCommands = [
  {
    id: "1",
    slug: "list-files",
    name: "List Files",
    description: "List all files in the current directory with detailed information",
    command: "ls -la",
    category: "File System",
    tags: ["files", "directory", "list"],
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
  },
]

export default function CommandPage({ params }: { params: { id: string } }) {
  const command = mockCommands.find((cmd) => cmd.id === params.id || cmd.slug === params.id)

  if (!command) {
    notFound()
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <div className="mb-8">
          <Button variant="ghost" asChild className="mb-4">
            <Link href="/commands" className="flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back to Commands
            </Link>
          </Button>
        </div>

        {/* Command Export Card */}
        <CommandExportCard command={command} />
      </div>
    </div>
  )
}
