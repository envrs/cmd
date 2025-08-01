import { type NextRequest, NextResponse } from "next/server"
import {
  getBrewfiles,
  getBrewfilesByCategory,
  getFeaturedBrewfiles,
  searchBrewfiles,
  createBrewfile,
} from "@/lib/brewfiles"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get("category")
    const search = searchParams.get("search")
    const limit = searchParams.get("limit")
    const offset = searchParams.get("offset")
    const featured = searchParams.get("featured")

    let brewfiles

    if (search) {
      brewfiles = await searchBrewfiles(search)
    } else if (featured === "true") {
      brewfiles = await getFeaturedBrewfiles()
    } else if (category) {
      brewfiles = await getBrewfilesByCategory(category)
    } else {
      brewfiles = await getBrewfiles()
    }

    // Apply pagination
    const total = brewfiles.length
    const limitNum = limit ? Number.parseInt(limit) : undefined
    const offsetNum = offset ? Number.parseInt(offset) : 0

    if (limitNum) {
      brewfiles = brewfiles.slice(offsetNum, offsetNum + limitNum)
    }

    return NextResponse.json({
      success: true,
      data: brewfiles,
      pagination: {
        total,
        limit: limitNum,
        offset: offsetNum,
        hasMore: limitNum ? offsetNum + limitNum < total : false,
      },
    })
  } catch (error) {
    console.error("Error fetching brewfiles:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch brewfiles" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, description, packages, author, category, featured } = body

    // Validate required fields
    if (!name || !packages || !Array.isArray(packages)) {
      return NextResponse.json({ success: false, error: "Name and packages array are required" }, { status: 400 })
    }

    // Generate slug from name
    const slug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "")

    const brewfile = await createBrewfile({
      name,
      slug,
      description,
      packages,
      author,
      category,
      featured: featured || false,
    })

    if (!brewfile) {
      return NextResponse.json({ success: false, error: "Failed to create brewfile" }, { status: 500 })
    }

    return NextResponse.json(
      {
        success: true,
        data: brewfile,
      },
      { status: 201 },
    )
  } catch (error) {
    console.error("Error creating brewfile:", error)
    return NextResponse.json({ success: false, error: "Failed to create brewfile" }, { status: 500 })
  }
}
