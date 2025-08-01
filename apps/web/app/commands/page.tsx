import { Suspense } from "react"
import { CommandsList } from "@/components/commands/CommandsList"
import { SearchBox } from "@/components/search/SearchBox"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Terminal, Search } from "lucide-react"

export default function CommandsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
              <Terminal className="w-8 h-8 text-blue-600 dark:text-blue-400" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Commands</h1>
          </div>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Discover and customize terminal commands for your development workflow
          </p>
        </div>

        {/* Search Section */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Search className="w-5 h-5" />
              Search Commands
            </CardTitle>
          </CardHeader>
          <CardContent>
            <SearchBox placeholder="Search commands, descriptions, or tags..." />
          </CardContent>
        </Card>

        {/* Commands List */}
        <Suspense fallback={<CommandsListSkeleton />}>
          <CommandsList />
        </Suspense>
      </div>
    </div>
  )
}

function CommandsListSkeleton() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <Card key={i} className="animate-pulse">
          <CardHeader>
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
            <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
          </CardHeader>
          <CardContent>
            <div className="h-10 bg-gray-900 dark:bg-gray-800 rounded mb-4"></div>
            <div className="flex gap-2">
              <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-16"></div>
              <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-20"></div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
