import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { useResolveLocationMutation } from '../../lib/query/hooks/use-location'

interface LocationResolverProps {
  onLocationResolved: (data: {
    climateRefId: string
    variables: unknown
    revision: string
  }) => void
  initialZip?: string
}

export function LocationResolver({ onLocationResolved, initialZip = '' }: LocationResolverProps) {
  const [zip, setZip] = useState(initialZip)
  const resolveMutation = useResolveLocationMutation()

  const handleResolve = async () => {
    if (!zip) {
      return
    }

    try {
      const result = await resolveMutation.mutateAsync({ zip })
      onLocationResolved(result)
    } catch (error) {
      // Error is handled by TanStack Query
      console.error('Failed to resolve location:', error)
    }
  }

  const isLoading = resolveMutation.isPending
  const error = resolveMutation.error

  return (
    <Card>
      <CardHeader>
        <CardTitle>Step 1: Location</CardTitle>
        <CardDescription>
          Enter your ZIP code to load climate data for your area
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {error && (
          <div className="rounded-md bg-destructive/15 p-3 text-sm text-destructive">
            {error instanceof Error ? error.message : 'Failed to resolve location'}
          </div>
        )}
        <div className="flex gap-2">
          <Input
            type="text"
            placeholder="ZIP code (e.g., 30301)"
            value={zip}
            onChange={e => setZip(e.target.value)}
            onKeyDown={e => {
              if (e.key === 'Enter') {
                handleResolve()
              }
            }}
            disabled={isLoading}
            className="flex-1"
          />
          <Button onClick={handleResolve} disabled={isLoading || !zip}>
            {isLoading ? 'Loading...' : 'Resolve'}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

