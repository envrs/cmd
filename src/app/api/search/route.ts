import { type NextRequest, NextResponse } from "next/server"
import { searchWorkflows } from "@/lib/workflows"
import { searchBrewfiles } from "@/lib/brewfiles"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const query = searchParams.get("q")
    const type = searchParams.get("type") // 'commands', 'brewfiles', or 'all'
    const limit = searchParams.get("limit")

    if (!query) {
      return NextResponse.json({ success: false, error: "Search query is required" }, { status: 400 })
    }

    const limitNum = limit ? Number.parseInt(limit) : 10
    const results: any[] = []

    // Search commands
    if (type === "commands" || type === "all" || !type) {
      const workflows = await searchWorkflows(query)
      const commandResults = workflows
        .map((workflow) => ({
          ...workflow,
          type: "command",
          url: `/commands/workflows/${workflow.slug}`,
        }))
        .slice(0, type === "commands" ? limitNum : Math.floor(limitNum / 2))

      results.push(...commandResults)
    }

    // Search brewfiles
    if (type === "brewfiles" || type === "all" || !type) {
      const brewfiles = await searchBrewfiles(query)
      const brewfileResults = brewfiles
        .map((brewfile) => ({
          ...brewfile,
          type: "brewfile",
          url: `/brewfiles/${brewfile.slug}`,
        }))
        .slice(0, type === "brewfiles" ? limitNum : Math.floor(limitNum / 2))

      results.push(...brewfileResults)
    }

    // Sort by relevance (simple scoring based on name match)
    results.sort((a, b) => {
      const aNameMatch = a.name.toLowerCase().includes(query.toLowerCase()) ? 1 : 0
      const bNameMatch = b.name.toLowerCase().includes(query.toLowerCase()) ? 1 : 0
      return bNameMatch - aNameMatch
    })

    return NextResponse.json({
      success: true,
      data: results.slice(0, limitNum),
      query,
      total: results.length,
    })
  } catch (error) {
    console.error("Error performing search:", error)
    return NextResponse.json({ success: false, error: "Search failed" }, { status: 500 })
  }
}
