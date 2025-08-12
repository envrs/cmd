"use client"

import { useCallback, useState } from "react"
import { useDropzone } from "react-dropzone"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Upload, File, X, CheckCircle, AlertTriangle } from "lucide-react"
import { cn } from "@/lib/utils"
import { toast } from "sonner"

interface FileUploadProps {
  onDataParsed: (data: any, filename?: string) => void
  isLoading: boolean
  acceptedTypes: "commands" | "brewfiles" | "all"
}

interface UploadedFile {
  file: File
  content: string
  status: "uploading" | "success" | "error"
  error?: string
  progress?: number
}

// Security constants
const MAX_FILE_SIZE = 10 * 1024 * 1024 // 10MB
const MAX_FILES = 10
const ALLOWED_MIME_TYPES = {
  "application/json": [".json"],
  "text/csv": [".csv"],
  "application/x-yaml": [".yaml", ".yml"],
  "text/yaml": [".yaml", ".yml"],
  "text/plain": [".txt"],
}

export function FileUpload({ onDataParsed, isLoading, acceptedTypes }: FileUploadProps) {
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([])

  const validateFile = (file: File): string | null => {
    // Check file size
    if (file.size > MAX_FILE_SIZE) {
      return `File size exceeds ${MAX_FILE_SIZE / 1024 / 1024}MB limit`
    }

    // Check file extension
    const extension = file.name.split(".").pop()?.toLowerCase()
    const allowedExtensions = Object.values(ALLOWED_MIME_TYPES).flat()
    if (!extension || !allowedExtensions.some((ext) => ext === `.${extension}`)) {
      return `Unsupported file type. Allowed: ${allowedExtensions.join(", ")}`
    }

    // Check MIME type if available
    if (file.type && !Object.keys(ALLOWED_MIME_TYPES).includes(file.type)) {
      return `Invalid MIME type: ${file.type}`
    }

    return null
  }

  const sanitizeContent = (content: string): string => {
    // Remove potential script tags and other dangerous content
    return content
      .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
      .replace(/javascript:/gi, "")
      .replace(/on\w+\s*=/gi, "")
  }

  const onDrop = useCallback(
    async (acceptedFiles: File[], rejectedFiles: any[]) => {
      // Handle rejected files
      rejectedFiles.forEach(({ file, errors }) => {
        toast.error(`Failed to upload ${file.name}`, {
          description: errors.map((e: any) => e.message).join(", "),
        })
      })

      // Check total file limit
      if (uploadedFiles.length + acceptedFiles.length > MAX_FILES) {
        toast.error(`Maximum ${MAX_FILES} files allowed`)
        return
      }

      const validFiles: File[] = []

      // Validate each file
      for (const file of acceptedFiles) {
        const error = validateFile(file)
        if (error) {
          toast.error(`${file.name}: ${error}`)
          continue
        }
        validFiles.push(file)
      }

      if (validFiles.length === 0) return

      const newFiles: UploadedFile[] = validFiles.map((file) => ({
        file,
        content: "",
        status: "uploading" as const,
        progress: 0,
      }))

      setUploadedFiles((prev) => [...prev, ...newFiles])

      // Process files with progress tracking
      for (let i = 0; i < validFiles.length; i++) {
        const file = validFiles[i]
        try {
          const content = await readFileWithProgress(file, (progress) => {
            setUploadedFiles((prev) => prev.map((f) => (f.file === file ? { ...f, progress } : f)))
          })

          const sanitizedContent = sanitizeContent(content)
          const parsedContent = await parseFileContent(sanitizedContent, file.name)

          setUploadedFiles((prev) =>
            prev.map((f) =>
              f.file === file ? { ...f, content: sanitizedContent, status: "success" as const, progress: 100 } : f,
            ),
          )

          onDataParsed(parsedContent, file.name)
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : "Failed to read file"
          setUploadedFiles((prev) =>
            prev.map((f) => (f.file === file ? { ...f, status: "error" as const, error: errorMessage } : f)),
          )
          toast.error(`Failed to process ${file.name}`, {
            description: errorMessage,
          })
        }
      }
    },
    [onDataParsed, uploadedFiles.length],
  )

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: ALLOWED_MIME_TYPES,
    multiple: true,
    disabled: isLoading,
    maxSize: MAX_FILE_SIZE,
    maxFiles: MAX_FILES,
  })

  const removeFile = (fileToRemove: File) => {
    setUploadedFiles((prev) => prev.filter((f) => f.file !== fileToRemove))
  }

  const clearAll = () => {
    setUploadedFiles([])
  }

  return (
    <div className="space-y-4">
      {/* Drop Zone */}
      <Card>
        <CardContent className="p-6">
          <div
            {...getRootProps()}
            className={cn(
              "border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors",
              isDragActive ? "border-blue-500 bg-blue-50 dark:bg-blue-950" : "border-gray-300 dark:border-gray-600",
              isLoading && "opacity-50 cursor-not-allowed",
            )}
          >
            <input {...getInputProps()} />
            <Upload className="w-12 h-12 mx-auto mb-4 text-gray-400" />
            {isDragActive ? (
              <p className="text-lg font-medium text-blue-600">Drop files here...</p>
            ) : (
              <div className="space-y-2">
                <p className="text-lg font-medium">Drop files here or click to browse</p>
                <p className="text-sm text-gray-500">
                  Supports JSON, CSV, YAML, and TXT files (max {MAX_FILE_SIZE / 1024 / 1024}MB each)
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Uploaded Files */}
      {uploadedFiles.length > 0 && (
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-medium">
                Uploaded Files ({uploadedFiles.length}/{MAX_FILES})
              </h3>
              <Button variant="ghost" size="sm" onClick={clearAll}>
                Clear All
              </Button>
            </div>

            <div className="space-y-3">
              {uploadedFiles.map((uploadedFile, index) => (
                <div key={index} className="flex items-center gap-3 p-3 border rounded-lg">
                  <File className="w-5 h-5 text-gray-400 flex-shrink-0" />

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-medium truncate">{uploadedFile.file.name}</span>
                      <span className="text-xs text-gray-500">({(uploadedFile.file.size / 1024).toFixed(1)} KB)</span>
                    </div>

                    {uploadedFile.status === "uploading" && (
                      <Progress value={uploadedFile.progress || 0} className="w-full h-2 mt-2" />
                    )}

                    {uploadedFile.status === "error" && (
                      <div className="flex items-center gap-1 mt-1">
                        <AlertTriangle className="w-3 h-3 text-red-600" />
                        <p className="text-xs text-red-600">{uploadedFile.error}</p>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    {uploadedFile.status === "success" && <CheckCircle className="w-5 h-5 text-green-600" />}
                    {uploadedFile.status === "error" && <X className="w-5 h-5 text-red-600" />}

                    <Button variant="ghost" size="sm" onClick={() => removeFile(uploadedFile.file)}>
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

async function readFileWithProgress(file: File, onProgress: (progress: number) => void): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()

    reader.onprogress = (e) => {
      if (e.lengthComputable) {
        const progress = (e.loaded / e.total) * 100
        onProgress(progress)
      }
    }

    reader.onload = (e) => {
      const result = e.target?.result as string
      if (!result) {
        reject(new Error("Failed to read file content"))
        return
      }
      resolve(result)
    }

    reader.onerror = () => reject(new Error("Failed to read file"))
    reader.readAsText(file)
  })
}

async function parseFileContent(content: string, filename: string): Promise<any> {
  const extension = filename.split(".").pop()?.toLowerCase()

  try {
    switch (extension) {
      case "json":
        return JSON.parse(content)

      case "csv":
        return parseCSV(content)

      case "yaml":
      case "yml":
        // Use proper YAML parser in production
        return parseYAML(content)

      case "txt":
        return parseTextList(content)

      default:
        // Try to auto-detect format
        try {
          return JSON.parse(content)
        } catch {
          return parseTextList(content)
        }
    }
  } catch (error) {
    throw new Error(
      `Failed to parse ${extension?.toUpperCase()} file: ${error instanceof Error ? error.message : "Unknown error"}`,
    )
  }
}

function parseCSV(content: string): any[] {
  const lines = content.trim().split("\n")
  if (lines.length < 2) throw new Error("CSV must have at least a header row and one data row")

  // Improved CSV parsing with proper quote handling
  const parseCSVLine = (line: string): string[] => {
    const result: string[] = []
    let current = ""
    let inQuotes = false

    for (let i = 0; i < line.length; i++) {
      const char = line[i]
      const nextChar = line[i + 1]

      if (char === '"') {
        if (inQuotes && nextChar === '"') {
          current += '"'
          i++ // Skip next quote
        } else {
          inQuotes = !inQuotes
        }
      } else if (char === "," && !inQuotes) {
        result.push(current.trim())
        current = ""
      } else {
        current += char
      }
    }

    result.push(current.trim())
    return result
  }

  const headers = parseCSVLine(lines[0])
  const data = []

  for (let i = 1; i < lines.length; i++) {
    if (!lines[i].trim()) continue // Skip empty lines

    const values = parseCSVLine(lines[i])
    const row: any = {}

    headers.forEach((header, index) => {
      let value = values[index] || ""

      // Handle arrays in CSV (comma-separated values in quotes)
      if (header === "tags" || header === "packages") {
        if (value.includes(",")) {
          value = value
            .split(",")
            .map((v: string) => v.trim())
            .filter((v: string) => v)
        } else if (value) {
          value = [value]
        } else {
          value = []
        }
      }

      row[header] = value
    })

    data.push(row)
  }

  return data
}

function parseYAML(content: string): any {
  // This is a basic YAML parser - use js-yaml in production
  try {
    const documents = content.split("---").filter((doc) => doc.trim())
    const parsed = documents.map((doc) => {
      const lines = doc.trim().split("\n")
      const obj: any = {}

      for (const line of lines) {
        if (line.includes(":") && !line.trim().startsWith("#")) {
          const colonIndex = line.indexOf(":")
          const key = line.substring(0, colonIndex).trim()
          let value = line.substring(colonIndex + 1).trim()

          // Handle arrays in YAML
          if (value.startsWith("[") && value.endsWith("]")) {
            try {
              value = JSON.parse(value)
            } catch {
              // Fallback to simple array parsing
              value = value
                .slice(1, -1)
                .split(",")
                .map((v: string) => v.trim().replace(/['"]/g, ""))
            }
          } else {
            value = value.replace(/^["']|["']$/g, "")
          }

          obj[key] = value
        }
      }

      return obj
    })

    return parsed.length === 1 ? parsed[0] : parsed
  } catch (error) {
    throw new Error("Invalid YAML format")
  }
}

function parseTextList(content: string): any[] {
  const lines = content
    .trim()
    .split("\n")
    .filter((line) => line.trim() && !line.trim().startsWith("#"))

  return lines.map((line, index) => ({
    name: line.trim().length > 50 ? `${line.trim().substring(0, 47)}...` : line.trim(),
    command: line.trim(),
    description: `Imported command: ${line.trim()}`,
    category: "Imported",
    tags: ["imported"],
  }))
}
