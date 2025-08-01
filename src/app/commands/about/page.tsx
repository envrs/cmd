import Layout from "@/components/layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { GitHubIcon } from "@/components/icons/github"

export default function AboutPage() {
  return (
    <Layout>
      <div className="max-w-4xl mx-auto py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-black dark:text-white mb-4">About Commands.dev</h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">Learn more about our mission and how to contribute</p>
        </div>

        <div className="grid gap-8">
          <Card>
            <CardHeader>
              <CardTitle>Our Mission</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 dark:text-gray-300">
                Commands.dev is a searchable, templated catalog of popular terminal commands curated from across the
                internet. Our goal is to help developers find the commands they need at the speed of thought.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>How It Works</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 text-gray-600 dark:text-gray-300">
                <p>
                  We collect and curate terminal commands from various sources, organizing them with descriptions, tags,
                  and examples to make them easily searchable.
                </p>
                <p>
                  Each command includes detailed information about its usage, arguments, and practical examples to help
                  you understand how to use it effectively.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <GitHubIcon />
                Contributing
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 text-gray-600 dark:text-gray-300">
                <p>
                  Commands.dev is an open-source project, and we welcome contributions from the community. You can help
                  by:
                </p>
                <ul className="list-disc list-inside space-y-2">
                  <li>Adding new commands and workflows</li>
                  <li>Improving existing command descriptions</li>
                  <li>Fixing bugs and improving the user experience</li>
                  <li>Suggesting new features</li>
                </ul>
                <p>
                  Visit our{" "}
                  <a
                    href="https://github.com/warpdotdev/workflows"
                    className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub repository
                  </a>{" "}
                  to get started.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  )
}
