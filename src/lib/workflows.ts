import fs from "fs"
import path from "path"
import matter from "gray-matter"
import type { Workflow } from "@/types/workflow"

const workflowsDirectory = path.join(process.cwd(), "workflows")

export function getSortedWorkflowsData(): Workflow[] {
  // Get file names under /workflows
  const fileNames = fs.readdirSync(workflowsDirectory)
  const allWorkflowsData = fileNames.map((fileName) => {
    // Remove ".md" from file name to get id
    const id = fileName.replace(/\.md$/, "")

    // Read markdown file as string
    const fullPath = path.join(workflowsDirectory, fileName)
    const fileContents = fs.readFileSync(fullPath, "utf8")

    // Use gray-matter to parse the post metadata section
    const matterResult = matter(fileContents)

    // Combine the data with the id
    return {
      slug: id,
      ...matterResult.data,
    } as Workflow
  })
  // Sort workflows by name
  return allWorkflowsData.sort((a, b) => {
    if (a.name < b.name) {
      return -1
    } else {
      return 1
    }
  })
}

export function getAllWorkflowIds() {
  const fileNames = fs.readdirSync(workflowsDirectory)
  return fileNames.map((fileName) => {
    return {
      params: {
        id: fileName.replace(/\.md$/, ""),
      },
    }
  })
}

export function getWorkflowData(id: string): Workflow | null {
  try {
    const fullPath = path.join(workflowsDirectory, `${id}.md`)
    const fileContents = fs.readFileSync(fullPath, "utf8")

    // Use gray-matter to parse the post metadata section
    const matterResult = matter(fileContents)

    // Combine the data with the id
    return {
      slug: id,
      ...matterResult.data,
    } as Workflow
  } catch (error) {
    return null
  }
}

export function getAllCategoryIds() {
  const workflows = getSortedWorkflowsData()
  const categories = new Set<string>()

  workflows.forEach((workflow) => {
    if (workflow.tags) {
      workflow.tags.forEach((tag) => {
        categories.add(tag)
      })
    }
  })

  return Array.from(categories).map((category) => {
    return {
      params: {
        id: category,
      },
    }
  })
}

export function getWorkflowsByCategory(category: string): Workflow[] {
  const allWorkflows = getSortedWorkflowsData()
  return allWorkflows.filter((workflow) => {
    return workflow.tags && workflow.tags.includes(category)
  })
}
