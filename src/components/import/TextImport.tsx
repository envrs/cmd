"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { FileText, Code, Database } from "lucide-react"

interface TextImportProps {
  onDataParsed: (data: any) => void
  isLoading: boolean
  type: "commands" | "brewfiles" | "all"
}

export function TextImport({ onDataParsed, isLoading, type }: TextImportProps) {
  const [textContent, setTextContent] = useState("")
  const [format, setFormat] = useState<"json" | "csv" | "yaml" | "list">("json")

  const handleImport = () => {
    if (!textContent.trim()) return

    try {
      let parsedData

      switch (format) {
        case "json":
          parsedData = JSON.parse(textContent)
          break
        case "csv":
          parsedData = parseCSVText(textContent)
          break
        case "yaml":
          parsedData = parseYAMLText(textContent)
          break
        case "list":
          parsedData = parseListText(textContent)
          break
        default:
          throw new Error("Unsupported format")
      }

      onDataParsed(parsedData)
    } catch (error) {
      console.error("Failed to parse text:", error)
    }
  }

  const getPlaceholder = () => {
    switch (format) {
      case "json":
        return type === "commands"
          ? `[
  {
    "name": "List Files",
    "command": "ls -la",
    "description": "List all files with details",
    "category": "File System",
    "tags": ["files", "list"]
  }
]`
          : `[
  {
    "name": "Web Dev Setup",
    "description": "Essential web development tools",
    "packages": ["node", "git", "code"],
    "category": "Development",
    "author": "username"
  }
]`
      case "csv":
        return type === "commands"
          ? `name,command,description,category,tags
List Files,ls -la,List all files with details,File System,"files,list"`
          : `name,description,packages,category,author
Web Dev Setup,Essential web development tools,"node,git,code",Development,username`
      case "yaml":
        return `name: List Files
command: ls -la
description: List all files with details
tags: ["files", "list"]
---
name: Git Status
command: git status
description: Show git repository status
tags: ["git", "version-control"]`
      case "list":
        return `ls -la
git status
npm install
docker ps
grep -r "pattern" .`
      default:
        return ""
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileText className="w-5 h-5" />
          Paste Text Data
        </CardTitle>
        <CardDescription>Paste your data directly and select the format</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Format Selection */}
        <div className="space-y-2">
          <label className="text-sm font-medium">Data Format</label>
          <Select value={format} onValueChange={(value: any) => setFormat(value)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="json">
                <div className="flex items-center gap-2">
                  <Code className="w-4 h-4" />
                  JSON
                </div>
              </SelectItem>
              <SelectItem value="csv">
                <div className="flex items-center gap-2">
                  <Database className="w-4 h-4" />
                  CSV
                </div>
              </SelectItem>
              <SelectItem value="yaml">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4" />
                  YAML
                </div>
              </SelectItem>
              <SelectItem value="list">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4" />
                  Plain List
                </div>
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Format Info */}
        <div className="flex gap-2">
          <Badge variant="secondary" className="text-xs">
            {format.toUpperCase()}
          </Badge>
          <span className="text-xs text-gray-500">
            {format === "json" && "Structured JSON array"}
            {format === "csv" && "Comma-separated values with headers"}
            {format === "yaml" && "YAML documents separated by ---"}
            {format === "list" && "One item per line"}
          </span>
        </div>

        {/* Text Area */}
        <div className="space-y-2">
          <label className="text-sm font-medium">Data Content</label>
          <Textarea
            value={textContent}
            onChange={(e) => setTextContent(e.target.value)}
            placeholder={getPlaceholder()}
            className="min-h-[300px] font-mono text-sm"
          />
        </div>

        {/* Import Button */}
        <div className="flex justify-end">
          <Button onClick={handleImport} disabled={!textContent.trim() || isLoading}>
            {isLoading ? "Processing..." : "Parse Data"}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

function parseCSVText(content: string): any[] {
  const lines = content.trim().split("\n")
  if (lines.length < 2) throw new Error("CSV must have at least a header row and one data row")

  const headers = lines[0].split(",").map((h) => h.trim().replace(/"/g, ""))
  const data = []

  for (let i = 1; i < lines.length; i++) {
    const values = lines[i].split(",").map((v) => v.trim().replace(/"/g, ""))
    const row: any = {}

    headers.forEach((header, index) => {
      let value = values[index] || ""

      // Handle arrays in CSV (comma-separated values in quotes)
      if (header === "tags" || header === "packages") {
        value = value
          .split(",")
          .map((v) => v.trim())
          .filter((v) => v)
      }

      row[header] = value
    })

    data.push(row)
  }

  return data
}

function parseYAMLText(content: string): any {
  const documents = content.split("---").filter((doc) => doc.trim())
  const parsed = documents.map((doc) => {
    const lines = doc.trim().split("\n")
    const obj: any = {}

    for (const line of lines) {
      if (line.includes(":")) {
        const [key, ...valueParts] = line.split(":")
        let value = valueParts.join(":").trim()

        // Handle arrays in YAML
        if (value.startsWith("[") && value.endsWith("]")) {
          value = JSON.parse(value)
        } else {
          value = value.replace(/^["']|["']$/g, "")
        }

        obj[key.trim()] = value
      }
    }

    return obj
  })

  return parsed.length === 1 ? parsed[0] : parsed
}

function parseListText(content: string): any[] {
  const lines = content
    .trim()
    .split("\n")
    .filter((line) => line.trim())
  return lines.map((line, index) => ({
    name: `Command ${index + 1}`,
    command: line.trim(),
    description: `Imported command: ${line.trim()}`,
    category: "Imported",
    tags: ["imported"],
  }))
}
