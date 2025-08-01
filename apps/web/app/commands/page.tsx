import { Suspense } from "react"
import { SearchBox } from "@/components/search/SearchBox"
import { CommandsList } from "@/components/commands/CommandsList"
import { CategoriesFilter } from "@/components/commands/CategoriesFilter"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Terminal, Search, Filter } from "lucide-react"

interface SearchParams {
  search?: string
  category?: string
  page?: string
}

export default function CommandsPage({
  searchParams,
}: {
  searchParams: SearchParams
}) {
  const search = searchParams.search || ""
  const category = searchParams.category || ""
  const page = Number.parseInt(searchParams.page || "1")

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="border-b bg-muted/30">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Terminal className="w-5 h-5 text-primary" />
              </div>
              <Badge variant="secondary">Commands</Badge>
            </div>

            <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Terminal Commands & Workflows</h1>

            <p className="text-lg text-muted-foreground mb-6">
              Discover useful terminal commands, scripts, and workflows curated by the developer community. Copy
              commands with one click and boost your productivity.
            </p>

            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <SearchBox
                placeholder="Search commands, descriptions, or tags..."
                defaultValue={search}
                className="pl-10"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Filter className="w-4 h-4" />
                  Filters
                </CardTitle>
                <CardDescription>Filter commands by category</CardDescription>
              </CardHeader>
              <CardContent>
                <Suspense fallback={<div className="animate-pulse h-32 bg-muted rounded" />}>
                  <CategoriesFilter selectedCategory={category} />
                </Suspense>
              </CardContent>
            </Card>
          </aside>

          {/* Main Content */}
          <main className="lg:col-span-3">
            <Suspense
              fallback={
                <div className="space-y-4">
                  {[...Array(6)].map((_, i) => (
                    <Card key={i} className="animate-pulse">
                      <CardContent className="p-6">
                        <div className="h-4 bg-muted rounded w-3/4 mb-2" />
                        <div className="h-3 bg-muted rounded w-1/2 mb-4" />
                        <div className="h-10 bg-muted rounded" />
                      </CardContent>
                    </Card>
                  ))}
                </div>
              }
            >
              <CommandsList search={search} category={category} page={page} />
            </Suspense>
          </main>
        </div>
      </section>
    </div>
  )
}
