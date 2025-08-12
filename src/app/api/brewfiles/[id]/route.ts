import { NextResponse } from "next/server"
import { DataStore } from "@/lib/data-store"

export async function GET(request: Request, { params }: { params: { id: string } }) {
  try {
    const brewfile = await DataStore.getBrewfileById(params.id)

    if (!brewfile) {
      return NextResponse.json({ success: false, error: "Brewfile not found" }, { status: 404 })
    }

    return NextResponse.json({
      success: true,
      data: brewfile,
    })
  } catch (error) {
    console.error("Error fetching brewfile:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch brewfile" }, { status: 500 })
  }
}
