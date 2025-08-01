import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Terminal, Package, Search, Zap } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">Commands & Brewfiles</h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Your ultimate developer toolkit - find commands at the speed of thought and discover curated Brewfiles
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-16">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center space-x-2">
                <Terminal className="h-8 w-8 text-blue-600" />
                <CardTitle className="text-2xl">Commands</CardTitle>
              </div>
              <CardDescription className="text-lg">
                Search through thousands of terminal commands and workflows
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                  <Search className="h-4 w-4" />
                  <span>Instant search across all commands</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                  <Zap className="h-4 w-4" />
                  <span>Copy commands with one click</span>
                </div>
                <Link href="/commands">
                  <Button className="w-full mt-4">Explore Commands</Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center space-x-2">
                <Package className="h-8 w-8 text-green-600" />
                <CardTitle className="text-2xl">Brewfiles</CardTitle>
              </div>
              <CardDescription className="text-lg">
                Discover and share curated Homebrew package collections
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                  <Search className="h-4 w-4" />
                  <span>Browse curated package lists</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                  <Zap className="h-4 w-4" />
                  <span>One-click Brewfile installation</span>
                </div>
                <Link href="/brewfiles">
                  <Button className="w-full mt-4 bg-transparent" variant="outline">
                    Browse Brewfiles
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Stats */}
        <div className="text-center">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-2xl mx-auto">
            <div>
              <div className="text-3xl font-bold text-blue-600">1000+</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Commands</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-600">500+</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Brewfiles</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-600">50+</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Categories</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-orange-600">10k+</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Users</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
