import { notFound } from "next/navigation"
import { Layout } from "@/components/layout"
import { WorkflowPageClient } from "./WorkflowPageClient"
import { getAllWorkflowIds } from "@/lib/workflows"

// Mock workflow data
const mockWorkflows = {
  "git-basics": {
    id: "git-basics",
    title: "Git Basics",
    description: "Essential Git commands for version control",
    tags: ["git", "version-control", "basics"],
    command: "git status",
    category: "git",
    content: `# Git Basics

Essential Git commands every developer should know.

## Check Status
\`\`\`bash
git status
\`\`\`

## Add Files
\`\`\`bash
git add .
\`\`\`

## Commit Changes
\`\`\`bash
git commit -m "Your commit message"
\`\`\`

## Push to Remote
\`\`\`bash
git push origin main
\`\`\`
`,
  },
  "docker-commands": {
    id: "docker-commands",
    title: "Docker Commands",
    description: "Common Docker commands for container management",
    tags: ["docker", "containers", "devops"],
    command: "docker ps",
    category: "docker",
    content: `# Docker Commands

Common Docker commands for container management.

## List Containers
\`\`\`bash
docker ps
\`\`\`

## Build Image
\`\`\`bash
docker build -t myapp .
\`\`\`

## Run Container
\`\`\`bash
docker run -p 3000:3000 myapp
\`\`\`
`,
  },
}

export async function generateStaticParams() {
  const paths = getAllWorkflowIds()
  return paths.map((path) => ({
    id: path.params.id,
  }))
}

export default function WorkflowPage({ params }: { params: { id: string } }) {
  const workflow = mockWorkflows[params.id as keyof typeof mockWorkflows]

  if (!workflow) {
    notFound()
  }

  return (
    <Layout>
      <WorkflowPageClient workflow={workflow} />
    </Layout>
  )
}
