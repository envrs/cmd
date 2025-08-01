import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { CommandExportCard } from "@/components/commands/CommandExportCard"
import { prisma } from "@/lib/db"

interface CommandPageProps {
  params: {
    id: string
  }
}

async function getCommand(id: string) {
  const command = await prisma.workflow.findUnique({
    where: { slug: id },
    include: {
      category: true,
    },
  })

  if (!command) {
    return null
  }

  return command
}

export async function generateMetadata({ params }: CommandPageProps): Promise<Metadata> {
  const command = await getCommand(params.id)

  if (!command) {
    return {
      title: "Command Not Found",
    }
  }

  return {
    title: `${command.name} - Commands`,
    description: command.description,
    openGraph: {
      title: command.name,
      description: command.description || "",
      type: "article",
    },
  }
}

export default async function CommandPage({ params }: CommandPageProps) {
  const command = await getCommand(params.id)

  if (!command) {
    notFound()
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <CommandExportCard command={command} />
      </div>
    </div>
  )
}
