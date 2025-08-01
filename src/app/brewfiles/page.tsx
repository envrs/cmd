import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Search, Filter, Download, Star, Package } from "lucide-react"

export default function BrewfilesPage() {
  const brewfiles = [
    {
      id: "1",
      name: "Web Development Essentials",
      description: "Complete setup for modern web development with Node.js, React, and essential tools",
      packages: ["node", "git", "vscode", "chrome", "docker"],
      category: "Web Development",
      downloads: 2340,
      stars: 156,
    },
    {
      id: "2",
      name: "Data Science Stack",
      description: "Python, Jupyter, and data analysis tools for data scientists and researchers",
      packages: ["python", "jupyter", "pandas", "numpy", "matplotlib"],
      category: "Data Science",
      downloads: 1890,
      stars: 134,
    },
    {
      id: "3",
      name: "DevOps Toolkit",
      description: "Essential tools for DevOps engineers including Docker, Kubernetes, and monitoring",
      packages: ["docker", "kubectl", "terraform", "ansible", "prometheus"],
      category: "DevOps",
      downloads: 1567,
      stars: 98,
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <section className="border-b bg-gray-50/50">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Brewfile Collections</h1>
            <p className="text-xl text-gray-600 mb-8">
              Curated Homebrew package collections for different development environments and workflows.
            </p>

            {/* Search */}
            <div className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  placeholder="Search brewfiles..."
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
                Web Development
              </Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-gray-50">
                Data Science
              </Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-gray-50">
                DevOps
              </Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-gray-50">
                Mobile
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Brewfiles List */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {brewfiles.map((brewfile) => (
              <Card key={brewfile.id} className="group hover:shadow-lg transition-all duration-300">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg font-semibold mb-1 group-hover:text-blue-600 transition-colors">
                        {brewfile.name}
                      </CardTitle>
                      <Badge variant="secondary" className="text-xs">
                        {brewfile.category}
                      </Badge>
                    </div>
                    <Package className="w-5 h-5 text-gray-400" />
                  </div>
                  <p className="text-sm text-gray-600 mt-2">{brewfile.description}</p>
                </CardHeader>

                <CardContent className="space-y-4">
                  {/* Package Count */}
                  <div className="text-sm text-gray-600">
                    <span className="font-medium">{brewfile.packages.length} packages</span> included
                  </div>

                  {/* Sample Packages */}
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

                  {/* Stats and Actions */}
                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <div className="flex items-center gap-1">
                        <Download className="w-4 h-4" />
                        <span>{brewfile.downloads}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4" />
                        <span>{brewfile.stars}</span>
                      </div>
                    </div>
                    <Button size="sm" className="bg-green-600 hover:bg-green-700">
                      <Download className="w-4 h-4 mr-1" />
                      Install
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
