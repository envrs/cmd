import { NextResponse } from "next/server"
import { DataStore } from "@/lib/data-store"

export async function GET() {
  try {
    const categories = await DataStore.getCommandCategories()

    return NextResponse.json({
      success: true,
      data: categories,
    })
  } catch (error) {
    console.error("Error fetching command categories:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch command categories" }, { status: 500 })
  }
}
