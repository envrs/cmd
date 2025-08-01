import Link from "next/link"
import { Github, Twitter } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Commands & Brewfiles</h3>
            <p className="text-sm text-muted-foreground">
              Discover and share terminal commands and Homebrew package collections for developers.
            </p>
          </div>

          {/* Commands */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold">Commands</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/commands" className="text-muted-foreground hover:text-foreground transition-colors">
                  Browse Commands
                </Link>
              </li>
              <li>
                <Link
                  href="/commands/categories"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Categories
                </Link>
              </li>
              <li>
                <Link
                  href="/commands/popular"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Popular
                </Link>
              </li>
            </ul>
          </div>

          {/* Brewfiles */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold">Brewfiles</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/brewfiles" className="text-muted-foreground hover:text-foreground transition-colors">
                  Browse Brewfiles
                </Link>
              </li>
              <li>
                <Link
                  href="/brewfiles/featured"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Featured
                </Link>
              </li>
              <li>
                <Link
                  href="/brewfiles/leaderboard"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Leaderboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Community */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold">Community</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-foreground transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contribute" className="text-muted-foreground hover:text-foreground transition-colors">
                  Contribute
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-foreground transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 mt-8 border-t">
          <p className="text-sm text-muted-foreground">
            © 2024 Commands & Brewfiles. Built with Next.js and Tailwind CSS.
          </p>
          <div className="flex items-center gap-4 mt-4 md:mt-0">
            <Link href="https://github.com" className="text-muted-foreground hover:text-foreground transition-colors">
              <Github className="h-5 w-5" />
              <span className="sr-only">GitHub</span>
            </Link>
            <Link href="https://twitter.com" className="text-muted-foreground hover:text-foreground transition-colors">
              <Twitter className="h-5 w-5" />
              <span className="sr-only">Twitter</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
