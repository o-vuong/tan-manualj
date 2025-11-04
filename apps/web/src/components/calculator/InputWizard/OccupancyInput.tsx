import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../ui/card'
import { Input } from '../../ui/input'
import type { InternalGains } from '@shared-types'

interface OccupancyInputProps {
  internalGains?: InternalGains
  onChange: (internalGains: InternalGains) => void
}

export function OccupancyInput({ internalGains, onChange }: OccupancyInputProps) {
  const currentGains = internalGains || { occupants: 0, lighting: 0, appliances: 0 }

  const updateGains = (updates: Partial<InternalGains>) => {
    onChange({ ...currentGains, ...updates })
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Internal Gains</CardTitle>
        <CardDescription>Occupants, lighting, and appliances</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="text-sm font-medium">Occupants</label>
            <Input
              type="number"
              value={currentGains.occupants}
              onChange={e =>
                updateGains({ occupants: parseInt(e.target.value) || 0 })
              }
              placeholder="0"
            />
            <p className="text-xs text-muted-foreground mt-1">
              ~250 BTU/h per person
            </p>
          </div>
          <div>
            <label className="text-sm font-medium">Lighting (watts)</label>
            <Input
              type="number"
              value={currentGains.lighting}
              onChange={e =>
                updateGains({ lighting: parseFloat(e.target.value) || 0 })
              }
              placeholder="0"
            />
            <p className="text-xs text-muted-foreground mt-1">
              ~3.41 BTU/h per watt
            </p>
          </div>
          <div>
            <label className="text-sm font-medium">Appliances (watts)</label>
            <Input
              type="number"
              value={currentGains.appliances}
              onChange={e =>
                updateGains({ appliances: parseFloat(e.target.value) || 0 })
              }
              placeholder="0"
            />
            <p className="text-xs text-muted-foreground mt-1">
              ~3.41 BTU/h per watt
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

