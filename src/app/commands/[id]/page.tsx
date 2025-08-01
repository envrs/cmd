import { CommandExportCard } from "@/components/commands/CommandExportCard"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Eye, Heart, Share } from "lucide-react"
import Link from "next/link"

// Mock command data
const getCommand = (id: string) => {
  const commands = {
    "list-directory-contents": {
      id: "1",
      slug: "list-directory-contents",
      name: "List Directory Contents",
      description: "Display detailed information about files and directories in the current location",
      command: "ls -la",
      category: "File System",
      tags: ["filesystem", "directory", "list"],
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
  }
  return commands[id as keyof typeof commands] || null
}

export default function CommandPage({ params }: { params: { id: string } }) {
  const command = getCommand(params.id)

  if (!command) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Command not found</h1>
          <Link href="/commands">
            <Button>Back to Commands</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-white border-b">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-6">
            <Link href="/commands">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Commands
              </Button>
            </Link>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <Share className="w-4 h-4 mr-2" />
                Share
              </Button>
            </div>
          </div>

          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{command.name}</h1>
              <div className="flex items-center gap-4 text-sm text-gray-600">
                <div className="flex items-center gap-1">
                  <Eye className="w-4 h-4" />
                  <span>{command.views} views</span>
                </div>
                <div className="flex items-center gap-1">
                  <Heart className="w-4 h-4" />
                  <span>{command.likes} likes</span>
                </div>
                <Badge variant="secondary">{command.category}</Badge>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Command Export Card */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <CommandExportCard command={command} />
        </div>
      </section>
    </div>
  )
}
