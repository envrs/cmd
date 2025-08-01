import { prisma } from "./db"
import type { Workflow } from "@prisma/client"

export async function getSortedWorkflowsData(): Promise<Workflow[]> {
  try {
    const workflows = await prisma.workflow.findMany({
      orderBy: [{ featured: "desc" }, { views: "desc" }, { createdAt: "desc" }],
    })
    return workflows
  } catch (error) {
    console.error("Error fetching workflows:", error)
    return []
  }
}

export async function getWorkflowData(slug: string): Promise<Workflow | null> {
  try {
    const workflow = await prisma.workflow.findUnique({
      where: { slug },
    })

    // Increment view count
    if (workflow) {
      await prisma.workflow.update({
        where: { id: workflow.id },
        data: { views: { increment: 1 } },
      })
    }

    return workflow
  } catch (error) {
    console.error("Error fetching workflow:", error)
    return null
  }
}

export async function getWorkflowsByCategory(category: string): Promise<Workflow[]> {
  try {
    const workflows = await prisma.workflow.findMany({
      where: {
        OR: [{ category: { equals: category, mode: "insensitive" } }, { tags: { has: category } }],
      },
      orderBy: [{ featured: "desc" }, { views: "desc" }, { createdAt: "desc" }],
    })
    return workflows
  } catch (error) {
    console.error("Error fetching workflows by category:", error)
    return []
  }
}

export async function searchWorkflows(query: string): Promise<Workflow[]> {
  try {
    const workflows = await prisma.workflow.findMany({
      where: {
        OR: [
          { name: { contains: query, mode: "insensitive" } },
          { description: { contains: query, mode: "insensitive" } },
          { command: { contains: query, mode: "insensitive" } },
          { tags: { hasSome: [query] } },
        ],
      },
      orderBy: [{ featured: "desc" }, { views: "desc" }, { createdAt: "desc" }],
    })
    return workflows
  } catch (error) {
    console.error("Error searching workflows:", error)
    return []
  }
}

export async function createWorkflow(data: {
  name: string
  slug: string
  description?: string
  command: string
  tags?: string[]
  category?: string
  author?: string
  featured?: boolean
}): Promise<Workflow | null> {
  try {
    const workflow = await prisma.workflow.create({
      data,
    })
    return workflow
  } catch (error) {
    console.error("Error creating workflow:", error)
    return null
  }
}

export async function updateWorkflow(id: string, data: Partial<Workflow>): Promise<Workflow | null> {
  try {
    const workflow = await prisma.workflow.update({
      where: { id },
      data,
    })
    return workflow
  } catch (error) {
    console.error("Error updating workflow:", error)
    return null
  }
}

export async function deleteWorkflow(id: string): Promise<boolean> {
  try {
    await prisma.workflow.delete({
      where: { id },
    })
    return true
  } catch (error) {
    console.error("Error deleting workflow:", error)
    return false
  }
}

export async function getWorkflowCategories(): Promise<{ name: string; count: number; slug: string }[]> {
  try {
    const workflows = await prisma.workflow.findMany({
      select: { tags: true, category: true },
    })

    const categoryMap = new Map<string, number>()

    workflows.forEach((workflow) => {
      if (workflow.category) {
        categoryMap.set(workflow.category, (categoryMap.get(workflow.category) || 0) + 1)
      }
      if (workflow.tags) {
        workflow.tags.forEach((tag) => {
          categoryMap.set(tag, (categoryMap.get(tag) || 0) + 1)
        })
      }
    })

    return Array.from(categoryMap.entries())
      .map(([name, count]) => ({
        name,
        count,
        slug: name.toLowerCase().replace(/\s+/g, "-"),
      }))
      .sort((a, b) => b.count - a.count)
  } catch (error) {
    console.error("Error fetching workflow categories:", error)
    return []
  }
}
