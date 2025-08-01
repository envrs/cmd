import { getAllCategoryIds, getWorkflowsByCategory } from "@/lib/workflows"
import { WorkflowCards } from "@/components/WorkflowCard"
import Layout from "@/components/layout"

export async function generateStaticParams() {
  const paths = getAllCategoryIds()
  return paths.map((path) => ({
    id: path.params.id,
  }))
}

export default function CategoryPage({ params }: { params: { id: string } }) {
  const workflows = getWorkflowsByCategory(params.id)

  return (
    <Layout>
      <div className="py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-black dark:text-white mb-4">
            {params.id.charAt(0).toUpperCase() + params.id.slice(1)} Commands
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">Commands related to {params.id}</p>
        </div>
        <WorkflowCards workflows={workflows} isSearchResults={false} />
      </div>
    </Layout>
  )
}
