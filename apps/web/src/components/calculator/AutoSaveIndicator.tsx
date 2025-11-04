import { cn } from '../../lib/utils'

interface AutoSaveIndicatorProps {
  isSaving?: boolean
  lastSaved?: Date | null
  className?: string
}

export function AutoSaveIndicator({
  isSaving = false,
  lastSaved = null,
  className,
}: AutoSaveIndicatorProps) {
  return (
    <div className={cn('flex items-center gap-2 text-xs text-muted-foreground', className)}>
      {isSaving ? (
        <>
          <div className="h-2 w-2 animate-pulse rounded-full bg-primary" />
          <span>Saving...</span>
        </>
      ) : lastSaved ? (
        <>
          <div className="h-2 w-2 rounded-full bg-green-500" />
          <span>Saved {formatLastSaved(lastSaved)}</span>
        </>
      ) : (
        <>
          <div className="h-2 w-2 rounded-full bg-muted" />
          <span>Not saved</span>
        </>
      )}
    </div>
  )
}

function formatLastSaved(date: Date): string {
  const now = new Date()
  const diff = now.getTime() - date.getTime()
  const seconds = Math.floor(diff / 1000)
  const minutes = Math.floor(seconds / 60)

  if (minutes < 1) {
    return 'just now'
  }
  if (minutes < 60) {
    return `${minutes}m ago`
  }
  const hours = Math.floor(minutes / 60)
  if (hours < 24) {
    return `${hours}h ago`
  }
  const days = Math.floor(hours / 24)
  return `${days}d ago`
}

