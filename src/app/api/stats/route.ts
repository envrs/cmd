import { NextResponse } from "next/server"
import { prisma } from "@/lib/db"
import { DataStore } from "@/lib/data-store"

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
        stars: true,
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

    // Fetch commands and brewfiles using DataStore
    const [commands, brewfiles] = await Promise.all([DataStore.getCommands(), DataStore.getBrewfiles()])

    const totalViews = commands.reduce((sum, cmd) => sum + cmd.views, 0)
    const totalDownloadsFromBrewfiles = brewfileStats._sum.downloads || 0
    const totalLikesFromBrewfiles = brewfileStats._sum.likes || 0
    const totalStarsFromBrewfiles = brewfileStats._sum.stars || 0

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
        totalDownloads: totalDownloadsFromBrewfiles,
        totalLikes: totalLikesFromBrewfiles,
        totalStars: totalStarsFromBrewfiles,
      },
      overall: {
        totalItems: workflowStats._count.id + brewfileStats._count.id,
        totalCategories: uniqueWorkflowCategories.size + brewfileCategories.length,
      },
      totalCommands: commands.length,
      totalBrewfiles: brewfiles.length,
      totalViews,
      totalDownloads: totalDownloadsFromBrewfiles + totalViews,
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
