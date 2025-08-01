import { type NextRequest, NextResponse } from "next/server"
import { getSortedWorkflowsData, searchWorkflows } from "@/lib/workflows"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const search = searchParams.get("search")
    const category = searchParams.get("category")
    const featured = searchParams.get("featured")
    const limit = Number.parseInt(searchParams.get("limit") || "20")
    const offset = Number.parseInt(searchParams.get("offset") || "0")

    let workflows

    if (search) {
      workflows = await searchWorkflows(search)
    } else if (category) {
      const { getWorkflowsByCategory } = await import("@/lib/workflows")
      workflows = await getWorkflowsByCategory(category)
    } else {
      workflows = await getSortedWorkflowsData()
    }

    // Apply featured filter if specified
    if (featured === "true") {
      workflows = workflows.filter((workflow) => workflow.featured)
    }

    // Apply pagination
    const paginatedWorkflows = workflows.slice(offset, offset + limit)
    const total = workflows.length

    return NextResponse.json({
      success: true,
      data: paginatedWorkflows,
      pagination: {
        total,
        limit,
        offset,
        hasMore: offset + limit < total,
      },
    })
  } catch (error) {
    console.error("Error fetching commands:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch commands" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, slug, description, command, tags, category, author, featured } = body

    // Validate required fields
    if (!name || !slug || !command) {
      return NextResponse.json(
        { success: false, error: "Missing required fields: name, slug, command" },
        { status: 400 },
      )
    }

    const { createWorkflow } = await import("@/lib/workflows")
    const workflow = await createWorkflow({
      name,
      slug,
      description,
      command,
      tags,
      category,
      author,
      featured: featured || false,
    })

    if (!workflow) {
      return NextResponse.json({ success: false, error: "Failed to create command" }, { status: 500 })
    }

    return NextResponse.json({
      success: true,
      data: workflow,
    })
  } catch (error) {
    console.error("Error creating command:", error)
    return NextResponse.json({ success: false, error: "Failed to create command" }, { status: 500 })
  }
}
