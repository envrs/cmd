import { NextResponse } from "next/server"
import { DataStore } from "@/lib/data-store"

export async function GET() {
  try {
    const categories = await DataStore.getBrewfileCategories()

    return NextResponse.json({
      success: true,
      data: categories,
    })
  } catch (error) {
    console.error("Error fetching brewfile categories:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch brewfile categories" }, { status: 500 })
  }
}
