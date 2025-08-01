import { type NextRequest, NextResponse } from "next/server"
import { getWorkflowData, updateWorkflow, deleteWorkflow } from "@/lib/workflows"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const workflow = await getWorkflowData(params.id)

    if (!workflow) {
      return NextResponse.json({ success: false, error: "Command not found" }, { status: 404 })
    }

    return NextResponse.json({
      success: true,
      data: workflow,
    })
  } catch (error) {
    console.error("Error fetching command:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch command" }, { status: 500 })
  }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const body = await request.json()
    const workflow = await updateWorkflow(params.id, body)

    if (!workflow) {
      return NextResponse.json({ success: false, error: "Command not found or failed to update" }, { status: 404 })
    }

    return NextResponse.json({
      success: true,
      data: workflow,
    })
  } catch (error) {
    console.error("Error updating command:", error)
    return NextResponse.json({ success: false, error: "Failed to update command" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const success = await deleteWorkflow(params.id)

    if (!success) {
      return NextResponse.json({ success: false, error: "Command not found or failed to delete" }, { status: 404 })
    }

    return NextResponse.json({
      success: true,
      message: "Command deleted successfully",
    })
  } catch (error) {
    console.error("Error deleting command:", error)
    return NextResponse.json({ success: false, error: "Failed to delete command" }, { status: 500 })
  }
}
