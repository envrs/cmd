import { prisma } from "./db"
import type { Brewfile } from "@prisma/client"

export async function getBrewfiles(): Promise<Brewfile[]> {
  try {
    const brewfiles = await prisma.brewfile.findMany({
      orderBy: [{ featured: "desc" }, { downloads: "desc" }, { createdAt: "desc" }],
    })
    return brewfiles
  } catch (error) {
    console.error("Error fetching brewfiles:", error)
    return []
  }
}

export async function getBrewfileById(id: string): Promise<Brewfile | null> {
  try {
    const brewfile = await prisma.brewfile.findUnique({
      where: { id },
    })
    return brewfile
  } catch (error) {
    console.error("Error fetching brewfile:", error)
    return null
  }
}

export async function getBrewfileBySlug(slug: string): Promise<Brewfile | null> {
  try {
    const brewfile = await prisma.brewfile.findUnique({
      where: { slug },
    })

    // Increment download count
    if (brewfile) {
      await prisma.brewfile.update({
        where: { id: brewfile.id },
        data: { downloads: { increment: 1 } },
      })
    }

    return brewfile
  } catch (error) {
    console.error("Error fetching brewfile:", error)
    return null
  }
}

export async function getBrewfilesByCategory(category: string): Promise<Brewfile[]> {
  try {
    const brewfiles = await prisma.brewfile.findMany({
      where: {
        category: { equals: category, mode: "insensitive" },
      },
      orderBy: [{ featured: "desc" }, { downloads: "desc" }, { createdAt: "desc" }],
    })
    return brewfiles
  } catch (error) {
    console.error("Error fetching brewfiles by category:", error)
    return []
  }
}

export async function getFeaturedBrewfiles(): Promise<Brewfile[]> {
  try {
    const brewfiles = await prisma.brewfile.findMany({
      where: { featured: true },
      orderBy: [{ downloads: "desc" }, { createdAt: "desc" }],
    })
    return brewfiles
  } catch (error) {
    console.error("Error fetching featured brewfiles:", error)
    return []
  }
}

export async function searchBrewfiles(query: string): Promise<Brewfile[]> {
  try {
    const brewfiles = await prisma.brewfile.findMany({
      where: {
        OR: [
          { name: { contains: query, mode: "insensitive" } },
          { description: { contains: query, mode: "insensitive" } },
          { author: { contains: query, mode: "insensitive" } },
          { packages: { hasSome: [query] } },
        ],
      },
      orderBy: [{ featured: "desc" }, { downloads: "desc" }, { createdAt: "desc" }],
    })
    return brewfiles
  } catch (error) {
    console.error("Error searching brewfiles:", error)
    return []
  }
}

export async function createBrewfile(data: {
  name: string
  slug: string
  description?: string
  author?: string
  category?: string
  packages?: string[]
  featured?: boolean
}): Promise<Brewfile | null> {
  try {
    const brewfile = await prisma.brewfile.create({
      data,
    })
    return brewfile
  } catch (error) {
    console.error("Error creating brewfile:", error)
    return null
  }
}

export async function updateBrewfile(id: string, data: Partial<Brewfile>): Promise<Brewfile | null> {
  try {
    const brewfile = await prisma.brewfile.update({
      where: { id },
      data,
    })
    return brewfile
  } catch (error) {
    console.error("Error updating brewfile:", error)
    return null
  }
}

export async function deleteBrewfile(id: string): Promise<boolean> {
  try {
    await prisma.brewfile.delete({
      where: { id },
    })
    return true
  } catch (error) {
    console.error("Error deleting brewfile:", error)
    return false
  }
}

export async function getBrewfileCategories(): Promise<{ name: string; count: number; slug: string }[]> {
  try {
    const result = await prisma.brewfile.groupBy({
      by: ["category"],
      _count: {
        category: true,
      },
      where: {
        category: {
          not: null,
        },
      },
      orderBy: {
        _count: {
          category: "desc",
        },
      },
    })

    return result.map((item) => ({
      name: item.category!,
      count: item._count.category,
      slug: item.category!.toLowerCase().replace(/\s+/g, "-"),
    }))
  } catch (error) {
    console.error("Error fetching brewfile categories:", error)
    return []
  }
}
