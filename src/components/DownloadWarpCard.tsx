"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Download, ExternalLink } from "lucide-react"

export function DownloadWarpCard() {
  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Download className="h-5 w-5" />
          Download Warp
        </CardTitle>
        <CardDescription>
          Get the modern terminal that makes command-line workflows faster and more collaborative.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <p className="text-sm text-muted-foreground">
            Warp is a modern, Rust-based terminal with AI-powered command suggestions and collaborative features.
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <Button asChild className="w-full">
            <a
              href="https://www.warp.dev/download"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2"
            >
              <Download className="h-4 w-4" />
              Download for macOS
            </a>
          </Button>
          <Button variant="outline" asChild className="w-full bg-transparent">
            <a
              href="https://www.warp.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2"
            >
              <ExternalLink className="h-4 w-4" />
              Learn More
            </a>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
