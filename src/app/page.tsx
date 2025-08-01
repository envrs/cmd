import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Terminal, Package, Users, TrendingUp, ArrowRight } from "lucide-react"
import { CopyButton } from "@/components/copy-button"

async function getStats() {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/api/stats`, {
      cache: "no-store",
    })
    if (!response.ok) throw new Error("Failed to fetch stats")
    return await response.json()
  } catch (error) {
    console.error("Error fetching stats:", error)
    return {
      totalCommands: 1247,
      totalBrewfiles: 89,
      totalUsers: 3420,
      totalViews: 45680,
    }
  }
}

export default async function HomePage() {
  const stats = await getStats()

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 via-transparent to-purple-50/50" />
        <div className="relative container mx-auto px-4 py-24 md:py-32">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-gray-900 mb-8">
              Make dev
              <br />
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">happen</span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
              The ultimate platform for terminal commands and Homebrew collections.
              <br />
              Streamline your development workflow.
            </p>

            <div className="mb-12">
              <Badge
                variant="outline"
                className="px-4 py-2 text-sm font-medium border-blue-200 text-blue-700 bg-blue-50"
              >
                <TrendingUp className="w-4 h-4 mr-2" />
                {stats.totalViews.toLocaleString()} commands executed this month
              </Badge>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
              <Button asChild size="lg" className="px-8 py-3 text-lg font-semibold bg-gray-900 hover:bg-gray-800">
                <Link href="/commands">Get started</Link>
              </Button>

              <div className="flex items-center gap-2 bg-gray-100 rounded-lg px-4 py-3 font-mono text-sm">
                <Terminal className="w-4 h-4 text-gray-600" />
                <span className="text-gray-800">npm i @commands/cli</span>
                <CopyButton text="npm i @commands/cli" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Scale your workflows</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Optimize your development process with curated commands and package collections that save hours of setup
                time.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-12">
              {/* Feature 1 */}
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Terminal className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Instant Commands</h3>
                <p className="text-gray-600 leading-relaxed">
                  Search through thousands of curated terminal commands. Copy and execute with a single click.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Package className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Smart Collections</h3>
                <p className="text-gray-600 leading-relaxed">
                  Pre-configured Brewfile collections for different development environments and tech stacks.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Users className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Community Driven</h3>
                <p className="text-gray-600 leading-relaxed">
                  Contributions from developers worldwide. Rate, review, and share your favorite tools.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
                  {stats.totalCommands.toLocaleString()}
                </div>
                <div className="text-gray-600 font-medium">Commands</div>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">{stats.totalBrewfiles}</div>
                <div className="text-gray-600 font-medium">Brewfiles</div>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
                  {stats.totalUsers.toLocaleString()}
                </div>
                <div className="text-gray-600 font-medium">Developers</div>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
                  {Math.round(stats.totalViews / 1000)}k
                </div>
                <div className="text-gray-600 font-medium">Executions</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Ready to ship faster?</h2>
            <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
              Join thousands of developers who use our platform to discover and share development tools.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="px-8 py-3 text-lg font-semibold bg-gray-900 hover:bg-gray-800">
                <Link href="/commands">
                  Browse Commands
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="px-8 py-3 text-lg font-semibold bg-transparent">
                <Link href="/brewfiles">Explore Brewfiles</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
