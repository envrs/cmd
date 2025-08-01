export interface Workflow {
  slug: string
  name: string
  description?: string
  command: string
  tags?: string[]
  author?: string
  arguments?: WorkflowArgument[]
}

export interface WorkflowArgument {
  name: string
  description?: string
  default_value?: string
}
