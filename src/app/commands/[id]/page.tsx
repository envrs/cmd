import { notFound } from "next/navigation"
import { CommandExportCard } from "@/components/commands/CommandExportCard"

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
    parameters: [],
  },
]

interface CommandPageProps {
  params: {
    id: string
  }
}

export default async function CommandPage({ params }: CommandPageProps) {
  const command = mockCommands.find((cmd) => cmd.slug === params.id)

  if (!command) {
    notFound()
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <CommandExportCard command={command} />
    </div>
  )
}

export async function generateMetadata({ params }: CommandPageProps) {
  const command = mockCommands.find((cmd) => cmd.slug === params.id)

  if (!command) {
    return {
      title: "Command Not Found",
    }
  }

  return {
    title: `${command.name} - Commands`,
    description: command.description,
  }
}
