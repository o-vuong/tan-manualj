import { Card } from '../ui/card'

interface ModeBannerProps {
  isAuthenticated: boolean
  onSignIn?: () => void
}

export function ModeBanner({ isAuthenticated, onSignIn }: ModeBannerProps) {
  if (isAuthenticated) {
    return (
      <Card className="mb-4 border-primary bg-primary/5 p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-semibold">Signed In</p>
            <p className="text-sm text-muted-foreground">
              Your calculations are being saved to your account.
            </p>
          </div>
        </div>
      </Card>
    )
  }

  return (
    <Card className="mb-4 border-muted bg-muted/50 p-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="font-semibold">Anonymous Mode</p>
          <p className="text-sm text-muted-foreground">
            Calculations are stored locally. Sign in to save and access from anywhere.
          </p>
        </div>
        {onSignIn && (
          <button
            onClick={onSignIn}
            className="text-sm font-medium text-primary hover:underline"
          >
            Sign In
          </button>
        )}
      </div>
    </Card>
  )
}

