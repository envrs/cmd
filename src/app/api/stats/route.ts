import { NextResponse } from "next/server"
import { prisma } from "@/lib/db"

export async function GET() {
  try {
    // Get workflow stats
    const workflowStats = await prisma.workflow.aggregate({
      _count: {
        id: true,
      },
      _sum: {
        views: true,
        likes: true,
      },
    })

    const featuredWorkflows = await prisma.workflow.count({
      where: { featured: true },
    })

    const workflowCategories = await prisma.workflow.findMany({
      select: { tags: true, category: true },
    })

    const uniqueWorkflowCategories = new Set<string>()
    workflowCategories.forEach((workflow) => {
      if (workflow.category) uniqueWorkflowCategories.add(workflow.category)
      if (workflow.tags) {
        workflow.tags.forEach((tag) => uniqueWorkflowCategories.add(tag))
      }
    })

    // Get brewfile stats
    const brewfileStats = await prisma.brewfile.aggregate({
      _count: {
        id: true,
      },
      _sum: {
        downloads: true,
        likes: true,
      },
    })

    const featuredBrewfiles = await prisma.brewfile.count({
      where: { featured: true },
    })

    const brewfileCategories = await prisma.brewfile.groupBy({
      by: ["category"],
      where: {
        category: {
          not: null,
        },
      },
    })

    // Calculate total packages across all brewfiles
    const brewfilesWithPackages = await prisma.brewfile.findMany({
      select: { packages: true },
    })

    const totalPackages = brewfilesWithPackages.reduce((sum, brewfile) => {
      return sum + (brewfile.packages?.length || 0)
    }, 0)

    // Mock stats for now - replace with real database queries
    const stats = {
      commands: {
        total: workflowStats._count.id,
        categories: uniqueWorkflowCategories.size,
        featured: featuredWorkflows,
        totalViews: workflowStats._sum.views || 0,
        totalLikes: workflowStats._sum.likes || 0,
      },
      brewfiles: {
        total: brewfileStats._count.id,
        categories: brewfileCategories.length,
        featured: featuredBrewfiles,
        totalPackages,
        totalDownloads: brewfileStats._sum.downloads || 0,
        totalLikes: brewfileStats._sum.likes || 0,
      },
      overall: {
        totalItems: workflowStats._count.id + brewfileStats._count.id,
        totalCategories: uniqueWorkflowCategories.size + brewfileCategories.length,
      },
      totalCommands: 150,
      totalBrewfiles: 45,
      totalUsers: 1200,
      totalViews: 25000,
    }

    return NextResponse.json({
      success: true,
      data: stats,
    })
  } catch (error) {
    console.error("Error fetching stats:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch stats" }, { status: 500 })
  }
}
