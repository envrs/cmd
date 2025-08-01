import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CopyButton } from "@/components/ui/copy-button"
import { Pagination } from "@/components/ui/pagination"
import { Eye, Heart, Calendar, User } from "lucide-react"

interface Command {
  id: string
  name: string
  description: string
  command: string
  tags: string[]
  category: string
  author: string
  views: number
  likes: number
  createdAt: string
}

interface CommandsResponse {
  commands: Command[]
  total: number
  page: number
  limit: number
  totalPages: number
}

async function getCommands(search: string, category: string, page: number): Promise<CommandsResponse> {
  try {
    const params = new URLSearchParams({
      ...(search && { search }),
      ...(category && { category }),
      page: page.toString(),
      limit: "12",
    })

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/api/commands?${params}`,
      {
        cache: "revalidate",
        next: { revalidate: 300 }, // Revalidate every 5 minutes
      },
    )

    if (!response.ok) throw new Error("Failed to fetch commands")
    return await response.json()
  } catch (error) {
    console.error("Error fetching commands:", error)
    return {
      commands: [],
      total: 0,
      page: 1,
      limit: 12,
      totalPages: 0,
    }
  }
}

export async function CommandsList({
  search,
  category,
  page,
}: {
  search: string
  category: string
  page: number
}) {
  const data = await getCommands(search, category, page)

  if (data.commands.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-12">
          <div className="text-4xl mb-4">🔍</div>
          <h3 className="text-lg font-semibold mb-2">No commands found</h3>
          <p className="text-muted-foreground text-center">
            Try adjusting your search terms or filters to find what you're looking for.
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {/* Results header */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Showing {(page - 1) * data.limit + 1}-{Math.min(page * data.limit, data.total)} of {data.total} commands
        </p>
      </div>

      {/* Commands grid */}
      <div className="grid gap-6">
        {data.commands.map((command) => (
          <Card key={command.id} className="group hover:shadow-md transition-all duration-200">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-lg group-hover:text-primary transition-colors">{command.name}</CardTitle>
                  <CardDescription className="mt-1">{command.description}</CardDescription>
                </div>
                <Badge variant="secondary">{command.category}</Badge>
              </div>

              {/* Tags */}
              {command.tags.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-2">
                  {command.tags.slice(0, 4).map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                  {command.tags.length > 4 && (
                    <Badge variant="outline" className="text-xs">
                      +{command.tags.length - 4} more
                    </Badge>
                  )}
                </div>
              )}
            </CardHeader>

            <CardContent>
              {/* Command */}
              <div className="relative bg-muted rounded-lg p-3 mb-4">
                <code className="text-sm font-mono text-foreground block pr-12">{command.command}</code>
                <div className="absolute top-2 right-2">
                  <CopyButton text={command.command} />
                </div>
              </div>

              {/* Meta info */}
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1">
                    <User className="w-3 h-3" />
                    <span>{command.author}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    <span>{new Date(command.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1">
                    <Eye className="w-3 h-3" />
                    <span>{command.views}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Heart className="w-3 h-3" />
                    <span>{command.likes}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Pagination */}
      {data.totalPages > 1 && <Pagination currentPage={page} totalPages={data.totalPages} baseUrl="/commands" />}
    </div>
  )
}
