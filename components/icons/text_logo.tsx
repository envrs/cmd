interface TextLogoProps {
  className?: string
}

export function TextLogo({ className = "h-8" }: TextLogoProps) {
  return (
    <svg className={className} viewBox="0 0 200 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <text
        x="10"
        y="28"
        fontSize="24"
        fontWeight="bold"
        fill="currentColor"
        fontFamily="system-ui, -apple-system, sans-serif"
      >
        Commands
      </text>
    </svg>
  )
}
