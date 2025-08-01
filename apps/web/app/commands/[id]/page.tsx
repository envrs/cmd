import { notFound } from "next/navigation"
import { getWorkflowData } from "@/lib/workflows"
import { CommandExportCard } from "@/components/commands/CommandExportCard"

interface CommandPageProps {
  params: {
    id: string
  }
}

export default async function CommandPage({ params }: CommandPageProps) {
  const command = await getWorkflowData(params.id)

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
  const command = await getWorkflowData(params.id)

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
