import Link from "next/link"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
      <div className="max-w-4xl mx-auto px-6 py-12 text-center">
        <h1 className="text-5xl font-bold text-gray-900 mb-6">Commands & Brewfiles</h1>
        <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
          Discover useful terminal commands and manage your development environment with curated brewfiles
        </p>

        <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
          <Link
            href="/commands"
            className="group bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 hover:border-blue-300"
          >
            <div className="text-4xl mb-4">⚡</div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
              Commands
            </h2>
            <p className="text-gray-600">
              Browse and search through a collection of useful terminal commands and workflows
            </p>
          </Link>

          <Link
            href="/brewfiles"
            className="group bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 hover:border-green-300"
          >
            <div className="text-4xl mb-4">🍺</div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-3 group-hover:text-green-600 transition-colors">
              Brewfiles
            </h2>
            <p className="text-gray-600">Explore brewfiles to set up your development environment with ease</p>
          </Link>
        </div>
      </div>
    </div>
  )
}
