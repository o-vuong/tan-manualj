import { Button } from '../ui/button'

interface OAuthButtonsProps {
  onGoogleClick?: () => void
  onGithubClick?: () => void
  isLoading?: boolean
}

export function OAuthButtons({ onGoogleClick, onGithubClick, isLoading = false }: OAuthButtonsProps) {
  if (!onGoogleClick && !onGithubClick) {
    return null
  }

  return (
    <div className="space-y-2">
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-background px-2 text-muted-foreground">Or continue with</span>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {onGoogleClick && (
          <Button
            type="button"
            variant="outline"
            onClick={onGoogleClick}
            disabled={isLoading}
            className="w-full"
          >
            Google
          </Button>
        )}
        {onGithubClick && (
          <Button
            type="button"
            variant="outline"
            onClick={onGithubClick}
            disabled={isLoading}
            className="w-full"
          >
            GitHub
          </Button>
        )}
      </div>
    </div>
  )
}

