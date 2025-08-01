import { NextResponse } from "next/server"
import { getBrewfileCategories } from "@/lib/brewfiles"

export async function GET() {
  try {
    const categories = await getBrewfileCategories()

    return NextResponse.json({
      success: true,
      data: categories,
    })
  } catch (error) {
    console.error("Error fetching brewfile categories:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch categories" }, { status: 500 })
  }
}
