import { NextResponse } from "next/server"
import { DataStore } from "@/lib/data-store"

export async function GET(request: Request, { params }: { params: { id: string } }) {
  try {
    const command = await DataStore.getCommandById(params.id)

    if (!command) {
      return NextResponse.json({ success: false, error: "Command not found" }, { status: 404 })
    }

    return NextResponse.json({
      success: true,
      data: command,
    })
  } catch (error) {
    console.error("Error fetching command:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch command" }, { status: 500 })
  }
}
