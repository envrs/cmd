import type { Command, Brewfile } from "./data-store"

interface ExportData {
  commands: Command[]
  brewfiles: Brewfile[]
  query: string
  exportedAt: string
  exportType?: string
  totalItems?: number
}

export function exportToJSON(data: ExportData): string {
  return JSON.stringify(data, null, 2)
}

export function exportToCSV(data: ExportData): string {
  const { commands, brewfiles } = data

  // CSV Headers
  const headers = [
    "Type",
    "Name",
    "Description",
    "Category",
    "Command/Packages",
    "Tags",
    "Views/Downloads",
    "Likes/Stars",
    "URL",
    "Author",
    "Created",
  ]

  const rows: string[][] = [headers]

  // Add commands
  commands.forEach((command) => {
    rows.push([
      "Command",
      command.name,
      command.description,
      command.category,
      command.command,
      command.tags.join("; "),
      command.views.toString(),
      command.likes.toString(),
      `/commands/${command.slug}`,
      "", // No author for commands
      command.createdAt,
    ])
  })

  // Add brewfiles
  brewfiles.forEach((brewfile) => {
    rows.push([
      "Brewfile",
      brewfile.name,
      brewfile.description,
      brewfile.category,
      brewfile.packages.join("; "),
      brewfile.tags.join("; "),
      brewfile.downloads.toString(),
      brewfile.stars.toString(),
      `/brewfiles/${brewfile.slug}`,
      brewfile.author,
      brewfile.createdAt,
    ])
  })

  // Convert to CSV format
  return rows.map((row) => row.map((cell) => `"${cell.replace(/"/g, '""')}"`).join(",")).join("\n")
}

export function exportToMarkdown(data: ExportData): string {
  const { commands, brewfiles, query, exportedAt, exportType } = data

  let markdown = `# ${exportType === "bulk" ? "Bulk Export" : "Search Results Export"}\n\n`

  if (query) {
    markdown += `**Search Query:** "${query}"\n`
  }

  markdown += `**Exported:** ${new Date(exportedAt).toLocaleString()}\n`
  markdown += `**Total Results:** ${commands.length + brewfiles.length}\n\n`

  // Table of Contents
  if (commands.length > 0 && brewfiles.length > 0) {
    markdown += `## Table of Contents\n\n`
    markdown += `- [Commands (${commands.length})](#commands)\n`
    markdown += `- [Brewfiles (${brewfiles.length})](#brewfiles)\n\n`
  }

  // Commands section
  if (commands.length > 0) {
    markdown += `## Commands (${commands.length})\n\n`

    commands.forEach((command, index) => {
      markdown += `### ${index + 1}. ${command.name}\n\n`
      markdown += `**Category:** ${command.category}\n`
      markdown += `**Description:** ${command.description}\n\n`
      markdown += `**Command:**\n\`\`\`bash\n${command.command}\n\`\`\`\n\n`

      if (command.parameters && command.parameters.length > 0) {
        markdown += `**Parameters:**\n`
        command.parameters.forEach((param) => {
          markdown += `- \`${param.name}\`: ${param.description}`
          if (param.required) markdown += ` *(required)*`
          if (param.defaultValue) markdown += ` *(default: ${param.defaultValue})*`
          markdown += `\n`
        })
        markdown += `\n`
      }

      if (command.tags.length > 0) {
        markdown += `**Tags:** ${command.tags.map((tag) => `\`${tag}\``).join(", ")}\n`
      }

      markdown += `**Stats:** ${command.views} views, ${command.likes} likes\n`
      markdown += `**URL:** [View Details](/commands/${command.slug})\n`
      markdown += `**Created:** ${new Date(command.createdAt).toLocaleDateString()}\n\n`
      markdown += `---\n\n`
    })
  }

  // Brewfiles section
  if (brewfiles.length > 0) {
    markdown += `## Brewfiles (${brewfiles.length})\n\n`

    brewfiles.forEach((brewfile, index) => {
      markdown += `### ${index + 1}. ${brewfile.name}\n\n`
      markdown += `**Category:** ${brewfile.category}\n`
      markdown += `**Author:** ${brewfile.author}\n`
      markdown += `**Description:** ${brewfile.description}\n`
      markdown += `**Packages:** ${brewfile.packages.length} total\n`
      if (brewfile.featured) markdown += `**Featured:** ⭐ Yes\n`
      markdown += `\n`

      if (brewfile.packages.length > 0) {
        markdown += `**Package List:**\n`
        brewfile.packages.forEach((pkg) => {
          markdown += `- ${pkg}\n`
        })
        markdown += `\n`
      }

      if (brewfile.tags.length > 0) {
        markdown += `**Tags:** ${brewfile.tags.map((tag) => `\`${tag}\``).join(", ")}\n`
      }

      markdown += `**Stats:** ${brewfile.downloads} downloads, ${brewfile.stars} stars\n`
      markdown += `**URL:** [View Details](/brewfiles/${brewfile.slug})\n`
      markdown += `**Created:** ${new Date(brewfile.createdAt).toLocaleDateString()}\n\n`
      markdown += `---\n\n`
    })
  }

  markdown += `\n*Exported from Commands & Brewfiles Platform*`

  return markdown
}

export function exportToWarpWorkflow(commands: Command[]): string {
  const workflows = commands.map((command) => ({
    name: command.name,
    command: command.command,
    tags: command.tags,
    description: command.description,
    parameters: command.parameters || [],
  }))

  return JSON.stringify({ workflows }, null, 2)
}

export function exportToWarpYAML(commands: Command[]): string {
  const workflows = commands.map((command) => {
    const workflow: any = {
      name: command.name,
      command: command.command,
    }

    // Add optional fields only if they exist
    if (command.description) {
      workflow.description = command.description
    }

    if (command.tags && command.tags.length > 0) {
      workflow.tags = command.tags
    }

    // Add source attribution
    workflow.source_url = `https://commands.dev/commands/${command.slug}`

    // Add shells if specified (default to common shells)
    workflow.shells = ["bash", "zsh"]

    // Add arguments if the command has parameters
    if (command.parameters && command.parameters.length > 0) {
      workflow.arguments = command.parameters.map((param) => {
        const arg: any = {
          name: param.name,
        }

        if (param.description) {
          arg.description = param.description
        }

        if (param.defaultValue) {
          arg.default_value = param.defaultValue
        }

        return arg
      })
    }

    return workflow
  })

  // Convert to YAML format manually (simple implementation)
  let yaml = `# Warp Workflows Export\n`
  yaml += `# Generated on ${new Date().toISOString()}\n`
  yaml += `# Total workflows: ${workflows.length}\n\n`

  workflows.forEach((workflow, index) => {
    if (index > 0) yaml += `\n---\n\n`

    yaml += `name: "${workflow.name}"\n`
    yaml += `command: "${workflow.command}"\n`

    if (workflow.description) {
      yaml += `description: "${workflow.description}"\n`
    }

    if (workflow.tags && workflow.tags.length > 0) {
      yaml += `tags:\n`
      workflow.tags.forEach((tag: string) => {
        yaml += `  - "${tag}"\n`
      })
    }

    if (workflow.source_url) {
      yaml += `source_url: "${workflow.source_url}"\n`
    }

    if (workflow.shells && workflow.shells.length > 0) {
      yaml += `shells:\n`
      workflow.shells.forEach((shell: string) => {
        yaml += `  - "${shell}"\n`
      })
    }

    if (workflow.arguments && workflow.arguments.length > 0) {
      yaml += `arguments:\n`
      workflow.arguments.forEach((arg: any) => {
        yaml += `  - name: "${arg.name}"\n`
        if (arg.description) {
          yaml += `    description: "${arg.description}"\n`
        }
        if (arg.default_value) {
          yaml += `    default_value: "${arg.default_value}"\n`
        }
      })
    }
  })

  return yaml
}

export function exportToShellScript(commands: Command[]): string {
  let script = `#!/bin/bash\n\n`
  script += `# Exported Commands from Commands & Brewfiles Platform\n`
  script += `# Generated on ${new Date().toISOString()}\n`
  script += `# Total commands: ${commands.length}\n\n`

  script += `set -e  # Exit on any error\n\n`

  commands.forEach((command, index) => {
    script += `# ${index + 1}. ${command.name}\n`
    script += `# Category: ${command.category}\n`
    script += `# Description: ${command.description}\n`
    if (command.tags.length > 0) {
      script += `# Tags: ${command.tags.join(", ")}\n`
    }
    script += `echo "Running: ${command.name}"\n`
    script += `${command.command}\n`
    script += `echo "Completed: ${command.name}"\n`
    script += `echo ""\n\n`
  })

  script += `echo "All commands completed successfully!"\n`

  return script
}
