import { NextResponse } from "next/server"
import { DataStore } from "@/lib/data-store"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get("category")
    const search = searchParams.get("search")
    const featured = searchParams.get("featured")

    let brewfiles

    if (search) {
      brewfiles = await DataStore.searchBrewfiles(search)
    } else if (featured === "true") {
      brewfiles = await DataStore.getFeaturedBrewfiles()
    } else if (category) {
      brewfiles = await DataStore.getBrewfilesByCategory(category)
    } else {
      brewfiles = await DataStore.getBrewfiles()
    }

    return NextResponse.json({
      success: true,
      data: brewfiles,
    })
  } catch (error) {
    console.error("Error fetching brewfiles:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch brewfiles" }, { status: 500 })
  }
}
