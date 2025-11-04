import { useState, useCallback, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'
import { Button } from '../ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs'
import { RoomInput } from './InputWizard/RoomInput'
import { AssemblyInput } from './InputWizard/AssemblyInput'
import { SystemInput } from './InputWizard/SystemInput'
import { OccupancyInput } from './InputWizard/OccupancyInput'
import { AutoSaveIndicator } from './AutoSaveIndicator'
import type { LocationResolveResponse } from '@shared-types'
import type { ManualJInputs } from '@calc-engine'

interface InputWizardProps {
  locationData: LocationResolveResponse
  initialInputs?: Partial<ManualJInputs>
  onComplete: (inputs: ManualJInputs) => void
  onBack: () => void
}

export function InputWizard({
  locationData,
  initialInputs,
  onComplete,
  onBack,
}: InputWizardProps) {
  const [inputs, setInputs] = useState<Partial<ManualJInputs>>({
    location: initialInputs?.location || {
      zip: locationData.climateRefId.split('-')[0] || '',
      climateRefId: locationData.climateRefId,
    },
    rooms: initialInputs?.rooms || [],
    assemblies: initialInputs?.assemblies || {
      walls: [],
      windows: [],
      roof: { area: 0, rValue: 0 },
    },
    infiltration: initialInputs?.infiltration || {
      class: 'Average',
      airChangesPerHour: 0.5,
    },
    internalGains: initialInputs?.internalGains || {
      occupants: 0,
      lighting: 0,
      appliances: 0,
    },
    setpoints: initialInputs?.setpoints || {
      heating: 70,
      cooling: 75,
    },
  })

  const [lastSaved, setLastSaved] = useState<Date | null>(null)
  const [isSaving, setIsSaving] = useState(false)

  // Auto-save to localStorage
  const autoSave = useCallback(() => {
    setIsSaving(true)
    try {
      localStorage.setItem('manualj-inputs', JSON.stringify(inputs))
      setLastSaved(new Date())
    } catch (error) {
      console.error('Failed to save inputs:', error)
    } finally {
      setIsSaving(false)
    }
  }, [inputs])

  // Auto-save on input changes (debounced)
  useEffect(() => {
    const timer = setTimeout(() => {
      autoSave()
    }, 1000)

    return () => clearTimeout(timer)
  }, [autoSave])

  const handleComplete = useCallback(() => {
    // Validate required inputs
    if (!inputs.location || !inputs.rooms || inputs.rooms.length === 0) {
      return
    }

    const completeInputs: ManualJInputs = {
      location: inputs.location,
      rooms: inputs.rooms,
      assemblies: inputs.assemblies || {
        walls: [],
        windows: [],
        roof: { area: 0, rValue: 0 },
      },
      infiltration: inputs.infiltration || {
        class: 'Average',
        airChangesPerHour: 0.5,
      },
      internalGains: inputs.internalGains || {
        occupants: 0,
        lighting: 0,
        appliances: 0,
      },
      setpoints: inputs.setpoints || {
        heating: 70,
        cooling: 75,
      },
    }

    onComplete(completeInputs)
  }, [inputs, onComplete])

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Step 2: Building Inputs</CardTitle>
            <CardDescription>
              Enter your building specifications and system parameters
            </CardDescription>
          </div>
          <AutoSaveIndicator isSaving={isSaving} lastSaved={lastSaved} />
        </div>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="rooms" className="space-y-4">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="rooms">Rooms</TabsTrigger>
            <TabsTrigger value="assemblies">Assemblies</TabsTrigger>
            <TabsTrigger value="system">System</TabsTrigger>
            <TabsTrigger value="occupancy">Occupancy</TabsTrigger>
          </TabsList>

          <TabsContent value="rooms">
            <RoomInput
              rooms={inputs.rooms || []}
              onChange={rooms => setInputs(prev => ({ ...prev, rooms }))}
            />
          </TabsContent>

          <TabsContent value="assemblies">
            <AssemblyInput
              assemblies={inputs.assemblies}
              onChange={assemblies => setInputs(prev => ({ ...prev, assemblies }))}
            />
          </TabsContent>

          <TabsContent value="system">
            <SystemInput
              setpoints={inputs.setpoints}
              infiltration={inputs.infiltration}
              onChange={(setpoints, infiltration) =>
                setInputs(prev => ({ ...prev, setpoints, infiltration }))
              }
            />
          </TabsContent>

          <TabsContent value="occupancy">
            <OccupancyInput
              internalGains={inputs.internalGains}
              onChange={internalGains =>
                setInputs(prev => ({ ...prev, internalGains }))
              }
            />
          </TabsContent>
        </Tabs>

        <div className="mt-6 flex justify-between">
          <Button variant="outline" onClick={onBack}>
            Back
          </Button>
          <Button onClick={handleComplete} disabled={!inputs.rooms || inputs.rooms.length === 0}>
            Calculate
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

