"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Checkbox } from "@/components/ui/checkbox"
import { AlertCircle, CheckCircle, Terminal, Package, AlertTriangle } from "lucide-react"
import type { Command, Brewfile } from "@/lib/data-store"

interface ImportPreviewProps {
  data: {
    commands: Command[]
    brewfiles: Brewfile[]
    errors: string[]
    warnings: string[]
  }
  onConfirm: () => void
  onCancel: () => void
  onReset: () => void
}

export function ImportPreview({ data, onConfirm, onCancel, onReset }: ImportPreviewProps) {
  const [selectedCommands, setSelectedCommands] = useState<Set<string>>(new Set(data.commands.map((cmd) => cmd.id)))
  const [selectedBrewfiles, setSelectedBrewfiles] = useState<Set<string>>(new Set(data.brewfiles.map((bf) => bf.id)))

  const toggleCommand = (id: string) => {
    const newSelected = new Set(selectedCommands)
    if (newSelected.has(id)) {
      newSelected.delete(id)
    } else {
      newSelected.add(id)
    }
    setSelectedCommands(newSelected)
  }

  const toggleBrewfile = (id: string) => {
    const newSelected = new Set(selectedBrewfiles)
    if (newSelected.has(id)) {
      newSelected.delete(id)
    } else {
      newSelected.add(id)
    }
    setSelectedBrewfiles(newSelected)
  }

  const toggleAllCommands = () => {
    if (selectedCommands.size === data.commands.length) {
      setSelectedCommands(new Set())
    } else {
      setSelectedCommands(new Set(data.commands.map((cmd) => cmd.id)))
    }
  }

  const toggleAllBrewfiles = () => {
    if (selectedBrewfiles.size === data.brewfiles.length) {
      setSelectedBrewfiles(new Set())
    } else {
      setSelectedBrewfiles(new Set(data.brewfiles.map((bf) => bf.id)))
    }
  }

  const hasSelection = selectedCommands.size > 0 || selectedBrewfiles.size > 0

  return (
    <div className="space-y-6">
      {/* Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <Terminal className="w-5 h-5 text-blue-600" />
              Commands
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{data.commands.length}</div>
            <div className="text-sm text-gray-500">{selectedCommands.size} selected</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <Package className="w-5 h-5 text-green-600" />
              Brewfiles
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{data.brewfiles.length}</div>
            <div className="text-sm text-gray-500">{selectedBrewfiles.size} selected</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              {data.errors.length > 0 ? (
                <AlertCircle className="w-5 h-5 text-red-600" />
              ) : (
                <CheckCircle className="w-5 h-5 text-green-600" />
              )}
              Status
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-1">
              {data.errors.length > 0 && <div className="text-sm text-red-600">{data.errors.length} errors</div>}
              {data.warnings.length > 0 && (
                <div className="text-sm text-yellow-600">{data.warnings.length} warnings</div>
              )}
              {data.errors.length === 0 && data.warnings.length === 0 && (
                <div className="text-sm text-green-600">Ready to import</div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Errors and Warnings */}
      {(data.errors.length > 0 || data.warnings.length > 0) && (
        <div className="space-y-3">
          {data.errors.length > 0 && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                <div className="space-y-1">
                  <div className="font-medium">Errors found:</div>
                  <ul className="list-disc list-inside space-y-1">
                    {data.errors.map((error, index) => (
                      <li key={index} className="text-sm">
                        {error}
                      </li>
                    ))}
                  </ul>
                </div>
              </AlertDescription>
            </Alert>
          )}

          {data.warnings.length > 0 && (
            <Alert>
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                <div className="space-y-1">
                  <div className="font-medium">Warnings:</div>
                  <ul className="list-disc list-inside space-y-1">
                    {data.warnings.map((warning, index) => (
                      <li key={index} className="text-sm">
                        {warning}
                      </li>
                    ))}
                  </ul>
                </div>
              </AlertDescription>
            </Alert>
          )}
        </div>
      )}

      {/* Preview Tabs */}
      <Tabs defaultValue={data.commands.length > 0 ? "commands" : "brewfiles"} className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="commands" disabled={data.commands.length === 0}>
            Commands ({data.commands.length})
          </TabsTrigger>
          <TabsTrigger value="brewfiles" disabled={data.brewfiles.length === 0}>
            Brewfiles ({data.brewfiles.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="commands" className="space-y-4">
          {data.commands.length > 0 && (
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Commands Preview</CardTitle>
                  <Button variant="outline" size="sm" onClick={toggleAllCommands}>
                    {selectedCommands.size === data.commands.length ? "Deselect All" : "Select All"}
                  </Button>
                </div>
                <CardDescription>Review and select commands to import</CardDescription>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[400px]">
                  <div className="space-y-3">
                    {data.commands.map((command) => (
                      <div key={command.id} className="flex items-start gap-3 p-3 border rounded-lg">
                        <Checkbox
                          checked={selectedCommands.has(command.id)}
                          onCheckedChange={() => toggleCommand(command.id)}
                        />
                        <div className="flex-1 space-y-2">
                          <div className="flex items-center gap-2">
                            <h4 className="font-medium">{command.name}</h4>
                            <Badge variant="secondary">{command.category}</Badge>
                          </div>
                          <p className="text-sm text-gray-600">{command.description}</p>
                          <div className="bg-gray-900 text-gray-100 p-2 rounded font-mono text-sm">
                            {command.command}
                          </div>
                          <div className="flex gap-1">
                            {command.tags.map((tag) => (
                              <Badge key={tag} variant="outline" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="brewfiles" className="space-y-4">
          {data.brewfiles.length > 0 && (
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Brewfiles Preview</CardTitle>
                  <Button variant="outline" size="sm" onClick={toggleAllBrewfiles}>
                    {selectedBrewfiles.size === data.brewfiles.length ? "Deselect All" : "Select All"}
                  </Button>
                </div>
                <CardDescription>Review and select brewfiles to import</CardDescription>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[400px]">
                  <div className="space-y-3">
                    {data.brewfiles.map((brewfile) => (
                      <div key={brewfile.id} className="flex items-start gap-3 p-3 border rounded-lg">
                        <Checkbox
                          checked={selectedBrewfiles.has(brewfile.id)}
                          onCheckedChange={() => toggleBrewfile(brewfile.id)}
                        />
                        <div className="flex-1 space-y-2">
                          <div className="flex items-center gap-2">
                            <h4 className="font-medium">{brewfile.name}</h4>
                            <Badge variant="secondary">{brewfile.category}</Badge>
                            {brewfile.featured && (
                              <Badge variant="default" className="bg-yellow-500">
                                Featured
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm text-gray-600">{brewfile.description}</p>
                          <div className="text-sm">
                            <span className="font-medium">Author:</span> {brewfile.author}
                          </div>
                          <div className="text-sm">
                            <span className="font-medium">Packages ({brewfile.packages.length}):</span>
                            <div className="flex flex-wrap gap-1 mt-1">
                              {brewfile.packages.slice(0, 10).map((pkg) => (
                                <Badge key={pkg} variant="outline" className="text-xs">
                                  {pkg}
                                </Badge>
                              ))}
                              {brewfile.packages.length > 10 && (
                                <Badge variant="outline" className="text-xs">
                                  +{brewfile.packages.length - 10} more
                                </Badge>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>

      {/* Action Buttons */}
      <div className="flex justify-between">
        <Button variant="outline" onClick={onReset}>
          Import Different Data
        </Button>
        <div className="flex gap-3">
          <Button variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button onClick={onConfirm} disabled={!hasSelection || data.errors.length > 0}>
            Import Selected ({selectedCommands.size + selectedBrewfiles.size} items)
          </Button>
        </div>
      </div>
    </div>
  )
}
