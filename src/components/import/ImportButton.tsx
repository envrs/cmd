"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Upload, Database, Terminal } from "lucide-react"
import { ImportModal } from "./ImportModal"

interface ImportButtonProps {
  type: "commands" | "brewfiles" | "all"
  onImportComplete?: (data: any) => void
  className?: string
}

export function ImportButton({ type, onImportComplete, className }: ImportButtonProps) {
  const [isOpen, setIsOpen] = useState(false)

  const getButtonText = () => {
    switch (type) {
      case "commands":
        return "Import Commands"
      case "brewfiles":
        return "Import Brewfiles"
      case "all":
        return "Import Data"
      default:
        return "Import"
    }
  }

  const getIcon = () => {
    switch (type) {
      case "commands":
        return <Terminal className="w-4 h-4 mr-2" />
      case "brewfiles":
        return <Database className="w-4 h-4 mr-2" />
      default:
        return <Upload className="w-4 h-4 mr-2" />
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className={className}>
          {getIcon()}
          {getButtonText()}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Upload className="w-5 h-5" />
            {getButtonText()}
          </DialogTitle>
          <DialogDescription>
            Import {type === "all" ? "commands and brewfiles" : type} from JSON, CSV, YAML, or other formats
          </DialogDescription>
        </DialogHeader>
        <ImportModal
          type={type}
          onImportComplete={(data) => {
            onImportComplete?.(data)
            setIsOpen(false)
          }}
          onCancel={() => setIsOpen(false)}
        />
      </DialogContent>
    </Dialog>
  )
}
