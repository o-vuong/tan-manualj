import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../ui/card'
import { Input } from '../../ui/input'
import type { Setpoints, Infiltration } from '@shared-types'

interface SystemInputProps {
  setpoints?: Setpoints
  infiltration?: Infiltration
  onChange: (setpoints: Setpoints, infiltration: Infiltration) => void
}

export function SystemInput({ setpoints, infiltration, onChange }: SystemInputProps) {
  const currentSetpoints = setpoints || { heating: 70, cooling: 75 }
  const currentInfiltration = infiltration || { class: 'Average', airChangesPerHour: 0.5 }

  const updateSetpoints = (updates: Partial<Setpoints>) => {
    onChange({ ...currentSetpoints, ...updates }, currentInfiltration)
  }

  const updateInfiltration = (updates: Partial<Infiltration>) => {
    onChange(currentSetpoints, { ...currentInfiltration, ...updates })
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Setpoints</CardTitle>
          <CardDescription>Heating and cooling setpoints</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium">Heating Setpoint (°F)</label>
              <Input
                type="number"
                value={currentSetpoints.heating}
                onChange={e =>
                  updateSetpoints({ heating: parseFloat(e.target.value) || 70 })
                }
                placeholder="70"
              />
            </div>
            <div>
              <label className="text-sm font-medium">Cooling Setpoint (°F)</label>
              <Input
                type="number"
                value={currentSetpoints.cooling}
                onChange={e =>
                  updateSetpoints({ cooling: parseFloat(e.target.value) || 75 })
                }
                placeholder="75"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Infiltration</CardTitle>
          <CardDescription>Building infiltration class and air changes</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium">Infiltration Class</label>
              <select
                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm"
                value={currentInfiltration.class}
                onChange={e =>
                  updateInfiltration({
                    class: e.target.value as 'Tight' | 'Average' | 'Loose',
                  })
                }
              >
                <option value="Tight">Tight</option>
                <option value="Average">Average</option>
                <option value="Loose">Loose</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium">Air Changes Per Hour (ACH)</label>
              <Input
                type="number"
                step="0.1"
                value={currentInfiltration.airChangesPerHour}
                onChange={e =>
                  updateInfiltration({
                    airChangesPerHour: parseFloat(e.target.value) || 0,
                  })
                }
                placeholder="0.5"
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

