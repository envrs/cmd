import { Layout } from "@/components/layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Package, Download, Star } from "lucide-react"

// Mock brewfile data
const mockBrewfiles = [
  {
    id: "web-dev",
    title: "Web Development Setup",
    description: "Essential tools for modern web development",
    author: "webdev-pro",
    packages: ["node", "yarn", "git", "vscode", "chrome"],
    stars: 245,
    downloads: 1200,
  },
  {
    id: "data-science",
    title: "Data Science Toolkit",
    description: "Python and R tools for data analysis",
    author: "data-scientist",
    packages: ["python", "r", "jupyter", "pandas", "numpy"],
    stars: 189,
    downloads: 890,
  },
  {
    id: "devops",
    title: "DevOps Essentials",
    description: "Tools for deployment and infrastructure",
    author: "devops-guru",
    packages: ["docker", "kubernetes", "terraform", "ansible"],
    stars: 156,
    downloads: 670,
  },
]

export default function BrewfilesPage() {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Brewfiles</h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Discover and share curated Homebrew package collections
          </p>
        </div>

        {/* Search */}
        <div className="mb-8">
          <div className="max-w-2xl">
            <input
              type="text"
              placeholder="Search brewfiles..."
              className="w-full px-4 py-3 text-lg border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:border-gray-600 dark:bg-gray-800 dark:text-white"
            />
          </div>
        </div>

        {/* Brewfiles Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockBrewfiles.map((brewfile) => (
            <Card key={brewfile.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-2">
                    <Package className="h-5 w-5 text-green-600" />
                    <CardTitle className="text-lg">{brewfile.title}</CardTitle>
                  </div>
                  <div className="flex items-center space-x-1 text-sm text-gray-500">
                    <Star className="h-4 w-4" />
                    <span>{brewfile.stars}</span>
                  </div>
                </div>
                <CardDescription>{brewfile.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">by {brewfile.author}</p>
                    <div className="flex flex-wrap gap-1">
                      {brewfile.packages.slice(0, 3).map((pkg) => (
                        <Badge key={pkg} variant="outline" className="text-xs">
                          {pkg}
                        </Badge>
                      ))}
                      {brewfile.packages.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{brewfile.packages.length - 3} more
                        </Badge>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">{brewfile.downloads} downloads</span>
                    <Button size="sm">
                      <Download className="h-4 w-4 mr-2" />
                      Install
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </Layout>
  )
}
