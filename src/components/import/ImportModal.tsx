"use client"

import { useState, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { FileUpload } from "./FileUpload"
import { ImportPreview } from "./ImportPreview"
import { TextImport } from "./TextImport"
import { parseImportData, validateImportData } from "@/lib/import-utils"
import { AlertCircle, Upload, Type, LinkIcon } from "lucide-react"
import { toast } from "sonner"
import type { Command, Brewfile } from "@/lib/data-store"

interface ImportModalProps {
  type: "commands" | "brewfiles" | "all"
  onImportComplete: (data: { commands?: Command[]; brewfiles?: Brewfile[] }) => void
  onCancel: () => void
}

interface ParsedData {
  commands: Command[]
  brewfiles: Brewfile[]
  errors: string[]
  warnings: string[]
}

export function ImportModal({ type, onImportComplete, onCancel }: ImportModalProps) {
  const [parsedData, setParsedData] = useState<ParsedData | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [activeTab, setActiveTab] = useState("file")

  const handleDataParsed = useCallback(
    async (data: any, filename?: string) => {
      setIsLoading(true)
      try {
        const parsed = await parseImportData(data, type, filename)
        const validated = validateImportData(parsed, type)
        setParsedData(validated)
      } catch (error) {
        toast.error("Failed to parse import data", {
          description: error instanceof Error ? error.message : "Unknown error occurred",
        })
      } finally {
        setIsLoading(false)
      }
    },
    [type],
  )

  const handleImportConfirm = useCallback(() => {
    if (!parsedData) return

    const importData: { commands?: Command[]; brewfiles?: Brewfile[] } = {}

    if (parsedData.commands.length > 0) {
      importData.commands = parsedData.commands
    }

    if (parsedData.brewfiles.length > 0) {
      importData.brewfiles = parsedData.brewfiles
    }

    onImportComplete(importData)

    toast.success("Import completed successfully", {
      description: `Imported ${parsedData.commands.length} commands and ${parsedData.brewfiles.length} brewfiles`,
    })
  }, [parsedData, onImportComplete])

  const handleReset = useCallback(() => {
    setParsedData(null)
    setActiveTab("file")
  }, [])

  if (parsedData) {
    return <ImportPreview data={parsedData} onConfirm={handleImportConfirm} onCancel={onCancel} onReset={handleReset} />
  }

  return (
    <div className="space-y-6">
      {/* Import Methods */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="file" className="flex items-center gap-2">
            <Upload className="w-4 h-4" />
            File Upload
          </TabsTrigger>
          <TabsTrigger value="text" className="flex items-center gap-2">
            <Type className="w-4 h-4" />
            Paste Text
          </TabsTrigger>
          <TabsTrigger value="url" className="flex items-center gap-2">
            <LinkIcon className="w-4 h-4" />
            From URL
          </TabsTrigger>
        </TabsList>

        <TabsContent value="file" className="space-y-4">
          <FileUpload onDataParsed={handleDataParsed} isLoading={isLoading} acceptedTypes={type} />
        </TabsContent>

        <TabsContent value="text" className="space-y-4">
          <TextImport onDataParsed={handleDataParsed} isLoading={isLoading} type={type} />
        </TabsContent>

        <TabsContent value="url" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Import from URL</CardTitle>
              <CardDescription>Import data directly from a URL (JSON, CSV, or YAML format)</CardDescription>
            </CardHeader>
            <CardContent>
              <Alert>
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  URL import feature coming soon. For now, please download the file and use the file upload option.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Supported Formats */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Supported Formats</CardTitle>
          <CardDescription>We support importing data in the following formats</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="flex flex-col items-center gap-2 p-3 border rounded-lg">
              <Badge variant="secondary">JSON</Badge>
              <span className="text-xs text-center text-gray-600">Structured data format</span>
            </div>
            <div className="flex flex-col items-center gap-2 p-3 border rounded-lg">
              <Badge variant="secondary">CSV</Badge>
              <span className="text-xs text-center text-gray-600">Spreadsheet format</span>
            </div>
            <div className="flex flex-col items-center gap-2 p-3 border rounded-lg">
              <Badge variant="secondary">YAML</Badge>
              <span className="text-xs text-center text-gray-600">Warp workflows</span>
            </div>
            <div className="flex flex-col items-center gap-2 p-3 border rounded-lg">
              <Badge variant="secondary">TXT</Badge>
              <span className="text-xs text-center text-gray-600">Plain text lists</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Examples */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Import Examples</CardTitle>
          <CardDescription>Here are some examples of supported import formats</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {type !== "brewfiles" && (
            <div>
              <h4 className="font-medium mb-2">Commands (JSON)</h4>
              <pre className="text-xs bg-gray-100 dark:bg-gray-800 p-3 rounded overflow-x-auto">
                {`[
  {
    "name": "List Files",
    "command": "ls -la",
    "description": "List all files with details",
    "category": "File System",
    "tags": ["files", "list"]
  }
]`}
              </pre>
            </div>
          )}

          {type !== "commands" && (
            <div>
              <h4 className="font-medium mb-2">Brewfiles (JSON)</h4>
              <pre className="text-xs bg-gray-100 dark:bg-gray-800 p-3 rounded overflow-x-auto">
                {`[
  {
    "name": "Web Dev Setup",
    "description": "Essential web development tools",
    "packages": ["node", "git", "code"],
    "category": "Development",
    "author": "username"
  }
]`}
              </pre>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex justify-end gap-3">
        <Button variant="outline" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </div>
  )
}
