import type { Command, Brewfile } from "./data-store"

export interface ParsedImportData {
  commands: Command[]
  brewfiles: Brewfile[]
  errors: string[]
  warnings: string[]
}

export interface ImportValidationResult {
  isValid: boolean
  errors: string[]
  warnings: string[]
}

export interface RawImportItem {
  [key: string]: any
}

export interface ImportOptions {
  validateOnly?: boolean
  skipDuplicates?: boolean
  maxItems?: number
}

export async function parseImportData(
  data: unknown,
  type: "commands" | "brewfiles" | "all",
  filename?: string,
  options: ImportOptions = {},
): Promise<ParsedImportData> {
  const result: ParsedImportData = {
    commands: [],
    brewfiles: [],
    errors: [],
    warnings: [],
  }

  try {
    // Validate input data
    const validationResult = validateRawData(data)
    if (!validationResult.isValid) {
      result.errors.push(...validationResult.errors)
      return result
    }

    // Parse and normalize data
    let parsedData = await normalizeImportData(data)

    // Apply item limit if specified
    if (options.maxItems && parsedData.length > options.maxItems) {
      result.warnings.push(`Limiting import to ${options.maxItems} items (found ${parsedData.length})`)
      parsedData = parsedData.slice(0, options.maxItems)
    }

    // Process each item with proper error handling
    const processPromises = parsedData.map(async (item, index) => {
      try {
        if (type === "commands" || type === "all") {
          const command = await parseCommand(item, index)
          if (command) {
            result.commands.push(command)
          }
        }

        if (type === "brewfiles" || type === "all") {
          const brewfile = await parseBrewfile(item, index)
          if (brewfile) {
            result.brewfiles.push(brewfile)
          }
        }
      } catch (error) {
        result.errors.push(`Item ${index + 1}: ${error instanceof Error ? error.message : "Unknown error"}`)
      }
    })

    await Promise.all(processPromises)

    // Add filename-based warnings
    if (filename) {
      const ext = filename.split(".").pop()?.toLowerCase()
      if (ext === "yaml" || ext === "yml") {
        result.warnings.push("YAML import is experimental. Please verify the imported data.")
      }
    }
  } catch (error) {
    result.errors.push(`Parse error: ${error instanceof Error ? error.message : "Unknown error"}`)
  }

  return result
}

function validateRawData(data: unknown): ImportValidationResult {
  const result: ImportValidationResult = {
    isValid: true,
    errors: [],
    warnings: [],
  }

  if (data === null || data === undefined) {
    result.isValid = false
    result.errors.push("No data provided")
    return result
  }

  if (typeof data === "string" && data.trim().length === 0) {
    result.isValid = false
    result.errors.push("Empty data provided")
    return result
  }

  return result
}

async function normalizeImportData(data: unknown): Promise<RawImportItem[]> {
  let parsedData: unknown = data

  // Handle string data
  if (typeof data === "string") {
    try {
      parsedData = JSON.parse(data)
    } catch {
      // If JSON parsing fails, treat as plain text
      parsedData = data.split("\n").filter((line: string) => line.trim())
    }
  }

  // Ensure we have an array
  if (!Array.isArray(parsedData)) {
    if (typeof parsedData === "object" && parsedData !== null) {
      // Single object, wrap in array
      parsedData = [parsedData]
    } else {
      throw new Error("Data must be an array or object")
    }
  }

  return parsedData as RawImportItem[]
}

async function parseCommand(item: RawImportItem, index: number): Promise<Command | null> {
  if (typeof item === "string") {
    // Plain string - treat as command
    return {
      id: generateSecureId(),
      slug: slugify(`imported-command-${index + 1}`),
      name: truncateString(item, 100),
      command: item,
      description: `Imported command: ${truncateString(item, 200)}`,
      category: "Imported",
      tags: ["imported"],
      views: 0,
      likes: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
  }

  if (typeof item === "object" && item !== null) {
    // Validate required fields
    if (!item.command && !item.name) {
      throw new Error("Command must have either 'name' or 'command' field")
    }

    // Check if this looks like a command
    if (item.command || item.name) {
      return {
        id: item.id || generateSecureId(),
        slug: item.slug || slugify(item.name || `command-${index + 1}`),
        name: sanitizeString(item.name || `Command ${index + 1}`),
        command: sanitizeString(item.command || item.name || ""),
        description: sanitizeString(item.description || `Imported command: ${item.name || item.command}`),
        category: sanitizeString(item.category || "Imported"),
        tags: normalizeStringArray(item.tags, ["imported"]),
        views: normalizeNumber(item.views, 0),
        likes: normalizeNumber(item.likes, 0),
        parameters: item.parameters || item.arguments || [],
        createdAt: item.createdAt || new Date().toISOString(),
        updatedAt: item.updatedAt || new Date().toISOString(),
      }
    }
  }

  return null
}

async function parseBrewfile(item: RawImportItem, index: number): Promise<Brewfile | null> {
  if (typeof item === "object" && item !== null) {
    // Check if this looks like a brewfile
    if (item.packages || item.name) {
      const packages = normalizeStringArray(item.packages, [])

      return {
        id: item.id || generateSecureId(),
        slug: item.slug || slugify(item.name || `brewfile-${index + 1}`),
        name: sanitizeString(item.name || `Brewfile ${index + 1}`),
        description: sanitizeString(item.description || `Imported brewfile with ${packages.length} packages`),
        author: sanitizeString(item.author || "Unknown"),
        packages,
        category: sanitizeString(item.category || "Imported"),
        tags: normalizeStringArray(item.tags, ["imported"]),
        downloads: normalizeNumber(item.downloads, 0),
        stars: normalizeNumber(item.stars, 0),
        featured: Boolean(item.featured),
        createdAt: item.createdAt || new Date().toISOString(),
        updatedAt: item.updatedAt || new Date().toISOString(),
      }
    }
  }

  return null
}

export function validateImportData(data: ParsedImportData, type: "commands" | "brewfiles" | "all"): ParsedImportData {
  const result = { ...data }

  // Validate commands
  result.commands = result.commands.filter((command, index) => {
    const validation = validateCommand(command)
    if (!validation.isValid) {
      result.errors.push(`Command ${index + 1}: ${validation.errors.join(", ")}`)
      return false
    }
    result.warnings.push(...validation.warnings.map((w) => `Command "${command.name}": ${w}`))
    return true
  })

  // Validate brewfiles
  result.brewfiles = result.brewfiles.filter((brewfile, index) => {
    const validation = validateBrewfile(brewfile)
    if (!validation.isValid) {
      result.errors.push(`Brewfile ${index + 1}: ${validation.errors.join(", ")}`)
      return false
    }
    result.warnings.push(...validation.warnings.map((w) => `Brewfile "${brewfile.name}": ${w}`))
    return true
  })

  // Check for duplicates
  checkDuplicates(result)

  return result
}

function validateCommand(command: Command): ImportValidationResult {
  const result: ImportValidationResult = { isValid: true, errors: [], warnings: [] }

  if (!command.name || command.name.trim().length === 0) {
    result.isValid = false
    result.errors.push("Missing required field: name")
  }

  if (!command.command || command.command.trim().length === 0) {
    result.isValid = false
    result.errors.push("Missing required field: command")
  }

  if (command.command && command.command.length > 1000) {
    result.warnings.push(`Command is very long (${command.command.length} characters)`)
  }

  if (command.name && command.name.length > 100) {
    result.warnings.push(`Name is very long (${command.name.length} characters)`)
  }

  return result
}

function validateBrewfile(brewfile: Brewfile): ImportValidationResult {
  const result: ImportValidationResult = { isValid: true, errors: [], warnings: [] }

  if (!brewfile.name || brewfile.name.trim().length === 0) {
    result.isValid = false
    result.errors.push("Missing required field: name")
  }

  if (!brewfile.packages || brewfile.packages.length === 0) {
    result.warnings.push("No packages specified")
  }

  if (brewfile.packages && brewfile.packages.length > 100) {
    result.warnings.push(`Large number of packages (${brewfile.packages.length})`)
  }

  return result
}

function checkDuplicates(result: ParsedImportData): void {
  const commandNames = new Set<string>()
  const brewfileNames = new Set<string>()

  result.commands.forEach((command) => {
    if (commandNames.has(command.name.toLowerCase())) {
      result.warnings.push(`Duplicate command name: "${command.name}"`)
    }
    commandNames.add(command.name.toLowerCase())
  })

  result.brewfiles.forEach((brewfile) => {
    if (brewfileNames.has(brewfile.name.toLowerCase())) {
      result.warnings.push(`Duplicate brewfile name: "${brewfile.name}"`)
    }
    brewfileNames.add(brewfile.name.toLowerCase())
  })
}

// Utility functions
function generateSecureId(): string {
  return crypto.randomUUID?.() || Math.random().toString(36).substr(2, 9)
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .substring(0, 50) // Limit slug length
}

function sanitizeString(input: string): string {
  if (typeof input !== "string") return ""

  return input
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
    .replace(/javascript:/gi, "")
    .replace(/on\w+\s*=/gi, "")
    .trim()
}

function truncateString(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return text.substring(0, maxLength - 3) + "..."
}

function normalizeStringArray(input: unknown, fallback: string[] = []): string[] {
  if (Array.isArray(input)) {
    return input
      .filter((item) => typeof item === "string")
      .map((item) => sanitizeString(item))
      .filter((item) => item.length > 0)
  }

  if (typeof input === "string") {
    return input
      .split(",")
      .map((item) => sanitizeString(item))
      .filter((item) => item.length > 0)
  }

  return fallback
}

function normalizeNumber(input: unknown, fallback = 0): number {
  if (typeof input === "number" && !isNaN(input)) {
    return Math.max(0, Math.floor(input))
  }

  if (typeof input === "string") {
    const parsed = Number.parseInt(input, 10)
    if (!isNaN(parsed)) {
      return Math.max(0, parsed)
    }
  }

  return fallback
}
