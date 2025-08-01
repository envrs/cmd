import { CommandsList } from "@/components/commands/CommandsList"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, Filter, TrendingUp } from "lucide-react"

export default function CommandsPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <section className="border-b bg-gray-50/50">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Terminal Commands</h1>
            <p className="text-xl text-gray-600 mb-8">
              Discover and share useful terminal commands for everyday development tasks.
            </p>

            {/* Search */}
            <div className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  placeholder="Search commands..."
                  className="pl-10 h-12 text-lg bg-white border-gray-200 focus:border-blue-500"
                />
              </div>
              <Button variant="outline" size="lg" className="bg-white">
                <Filter className="w-4 h-4 mr-2" />
                Filters
              </Button>
            </div>

            {/* Categories */}
            <div className="flex flex-wrap gap-2 justify-center mt-8">
              <Badge variant="secondary" className="cursor-pointer hover:bg-gray-200">
                All
              </Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-gray-50">
                Git
              </Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-gray-50">
                Docker
              </Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-gray-50">
                File System
              </Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-gray-50">
                Node.js
              </Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-gray-50">
                Text Processing
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Commands List */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-gray-600" />
              <span className="text-gray-600">Showing 6 popular commands</span>
            </div>
            <Button variant="outline">Sort by popularity</Button>
          </div>

          <CommandsList />
        </div>
      </section>
    </div>
  )
}
