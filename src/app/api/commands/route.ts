import { type NextRequest, NextResponse } from "next/server"
import { getSortedWorkflowsData, getWorkflowsByCategory, searchWorkflows } from "@/lib/workflows"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get("category")
    const search = searchParams.get("search")
    const limit = searchParams.get("limit")
    const offset = searchParams.get("offset")
    const featured = searchParams.get("featured")

    let workflows

    if (search) {
      workflows = await searchWorkflows(search)
    } else if (category) {
      workflows = await getWorkflowsByCategory(category)
    } else {
      workflows = await getSortedWorkflowsData()
    }

    // Apply featured filter
    if (featured === "true") {
      workflows = workflows.filter((workflow) => workflow.featured)
    }

    // Apply pagination
    const total = workflows.length
    const limitNum = limit ? Number.parseInt(limit) : undefined
    const offsetNum = offset ? Number.parseInt(offset) : 0

    if (limitNum) {
      workflows = workflows.slice(offsetNum, offsetNum + limitNum)
    }

    return NextResponse.json({
      success: true,
      data: workflows,
      pagination: {
        total,
        limit: limitNum,
        offset: offsetNum,
        hasMore: limitNum ? offsetNum + limitNum < total : false,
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
    const { name, description, command, tags, category, author, featured } = body

    // Validate required fields
    if (!name || !command) {
      return NextResponse.json({ success: false, error: "Name and command are required" }, { status: 400 })
    }

    // Generate slug from name
    const slug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "")

    const { createWorkflow } = await import("@/lib/workflows")
    const workflow = await createWorkflow({
      name,
      slug,
      description,
      command,
      tags: tags || [],
      category,
      author,
      featured: featured || false,
    })

    if (!workflow) {
      return NextResponse.json({ success: false, error: "Failed to create workflow" }, { status: 500 })
    }

    return NextResponse.json(
      {
        success: true,
        data: workflow,
      },
      { status: 201 },
    )
  } catch (error) {
    console.error("Error creating workflow:", error)
    return NextResponse.json({ success: false, error: "Failed to create workflow" }, { status: 500 })
  }
}
