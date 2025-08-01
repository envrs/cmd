import { type NextRequest, NextResponse } from "next/server"
import { getBrewfileById, updateBrewfile, deleteBrewfile } from "@/lib/brewfiles"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const brewfile = await getBrewfileById(params.id)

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

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const body = await request.json()
    const brewfile = await updateBrewfile(params.id, body)

    if (!brewfile) {
      return NextResponse.json({ success: false, error: "Brewfile not found or update failed" }, { status: 404 })
    }

    return NextResponse.json({
      success: true,
      data: brewfile,
    })
  } catch (error) {
    console.error("Error updating brewfile:", error)
    return NextResponse.json({ success: false, error: "Failed to update brewfile" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const success = await deleteBrewfile(params.id)

    if (!success) {
      return NextResponse.json({ success: false, error: "Brewfile not found or delete failed" }, { status: 404 })
    }

    return NextResponse.json({
      success: true,
      message: "Brewfile deleted successfully",
    })
  } catch (error) {
    console.error("Error deleting brewfile:", error)
    return NextResponse.json({ success: false, error: "Failed to delete brewfile" }, { status: 500 })
  }
}
