"use client"

import { WarpLogo } from "./icons/warp_logo"

export default function DownloadWarpCard() {
  return (
    <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg p-6 text-white">
      <div className="flex items-center gap-4">
        <WarpLogo className="w-12 h-12" />
        <div>
          <h3 className="text-xl font-semibold mb-2">Download Warp Terminal</h3>
          <p className="text-purple-100 mb-4">The terminal for the 21st century. Fast, modern, and AI-powered.</p>
          <a
            href="https://www.warp.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-4 py-2 bg-white text-purple-600 rounded-lg font-medium hover:bg-purple-50 transition-colors"
          >
            Download Warp
          </a>
        </div>
      </div>
    </div>
  )
}
