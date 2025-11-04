import { useState } from 'react'
import { Button } from '../ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'

interface ClaimAnonymousRunsProps {
  onClaim: () => Promise<void>
  runCount?: number
  isLoading?: boolean
}

export function ClaimAnonymousRuns({
  onClaim,
  runCount = 0,
  isLoading = false,
}: ClaimAnonymousRunsProps) {
  const [error, setError] = useState<string | null>(null)

  if (runCount === 0) {
    return null
  }

  const handleClaim = async () => {
    setError(null)
    try {
      await onClaim()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to claim runs')
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Claim Your Calculations</CardTitle>
        <CardDescription>
          You have {runCount} anonymous calculation{runCount !== 1 ? 's' : ''}. Sign up to save
          them to your account.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {error && (
          <div className="mb-4 rounded-md bg-destructive/15 p-3 text-sm text-destructive">
            {error}
          </div>
        )}
        <Button onClick={handleClaim} className="w-full" disabled={isLoading}>
          {isLoading ? 'Claiming...' : 'Claim Calculations'}
        </Button>
      </CardContent>
    </Card>
  )
}

