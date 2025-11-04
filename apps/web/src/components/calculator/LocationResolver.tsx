import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { resolveLocation } from '../../routes/api/location/resolve'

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
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleResolve = async () => {
    if (!zip) {
      setError('Please enter a ZIP code')
      return
    }

    setIsLoading(true)
    setError(null)

    try {
      const result = await resolveLocation({ data: { zip } })
      onLocationResolved(result)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to resolve location')
    } finally {
      setIsLoading(false)
    }
  }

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
            {error}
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

