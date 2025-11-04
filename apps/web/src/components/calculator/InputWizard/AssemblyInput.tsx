import { useState } from 'react'
import { Button } from '../../ui/button'
import { Input } from '../../ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../ui/tabs'
import type { Assemblies, Wall, Window } from '@shared-types'

interface AssemblyInputProps {
  assemblies?: Assemblies
  onChange: (assemblies: Assemblies) => void
}

export function AssemblyInput({ assemblies, onChange }: AssemblyInputProps) {
  const walls = assemblies?.walls || []
  const windows = assemblies?.windows || []
  const roof = assemblies?.roof || { area: 0, rValue: 0 }

  const addWall = () => {
    const newWall: Wall = {
      id: `wall-${Date.now()}`,
      area: 0,
      rValue: 13,
      orientation: 'N',
    }
    onChange({
      ...assemblies,
      walls: [...walls, newWall],
      windows: windows || [],
      roof: roof,
    } as Assemblies)
  }

  const removeWall = (id: string) => {
    onChange({
      ...assemblies,
      walls: walls.filter(wall => wall.id !== id),
      windows: windows || [],
      roof: roof,
    } as Assemblies)
  }

  const updateWall = (id: string, updates: Partial<Wall>) => {
    onChange({
      ...assemblies,
      walls: walls.map(wall => (wall.id === id ? { ...wall, ...updates } : wall)),
      windows: windows || [],
      roof: roof,
    } as Assemblies)
  }

  const addWindow = () => {
    const newWindow: Window = {
      id: `window-${Date.now()}`,
      area: 0,
      shgc: 0.5,
      orientation: 'S',
    }
    onChange({
      ...assemblies,
      walls: walls || [],
      windows: [...windows, newWindow],
      roof: roof,
    } as Assemblies)
  }

  const removeWindow = (id: string) => {
    onChange({
      ...assemblies,
      walls: walls || [],
      windows: windows.filter(window => window.id !== id),
      roof: roof,
    } as Assemblies)
  }

  const updateWindow = (id: string, updates: Partial<Window>) => {
    onChange({
      ...assemblies,
      walls: walls || [],
      windows: windows.map(window =>
        window.id === id ? { ...window, ...updates } : window
      ),
      roof: roof,
    } as Assemblies)
  }

  return (
    <Tabs defaultValue="walls" className="space-y-4">
      <TabsList>
        <TabsTrigger value="walls">Walls</TabsTrigger>
        <TabsTrigger value="windows">Windows</TabsTrigger>
        <TabsTrigger value="roof">Roof</TabsTrigger>
      </TabsList>

      <TabsContent value="walls" className="space-y-4">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="text-lg font-semibold">Walls</h3>
            <p className="text-sm text-muted-foreground">Add wall assemblies</p>
          </div>
          <Button onClick={addWall}>Add Wall</Button>
        </div>

        {walls.length === 0 ? (
          <Card>
            <CardContent className="py-8 text-center">
              <p className="text-muted-foreground">No walls added yet</p>
              <Button onClick={addWall} className="mt-4">
                Add First Wall
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {walls.map(wall => (
              <Card key={wall.id}>
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <CardTitle>Wall {wall.id}</CardTitle>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => removeWall(wall.id)}
                    >
                      Remove
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="text-sm font-medium">Area (sqft)</label>
                      <Input
                        type="number"
                        value={wall.area}
                        onChange={e =>
                          updateWall(wall.id, { area: parseFloat(e.target.value) || 0 })
                        }
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium">R-Value</label>
                      <Input
                        type="number"
                        value={wall.rValue}
                        onChange={e =>
                          updateWall(wall.id, { rValue: parseFloat(e.target.value) || 0 })
                        }
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium">Orientation</label>
                      <select
                        className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm"
                        value={wall.orientation}
                        onChange={e =>
                          updateWall(wall.id, {
                            orientation: e.target.value as 'N' | 'S' | 'E' | 'W',
                          })
                        }
                      >
                        <option value="N">North</option>
                        <option value="S">South</option>
                        <option value="E">East</option>
                        <option value="W">West</option>
                      </select>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </TabsContent>

      <TabsContent value="windows" className="space-y-4">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="text-lg font-semibold">Windows</h3>
            <p className="text-sm text-muted-foreground">Add window assemblies</p>
          </div>
          <Button onClick={addWindow}>Add Window</Button>
        </div>

        {windows.length === 0 ? (
          <Card>
            <CardContent className="py-8 text-center">
              <p className="text-muted-foreground">No windows added yet</p>
              <Button onClick={addWindow} className="mt-4">
                Add First Window
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {windows.map(window => (
              <Card key={window.id}>
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <CardTitle>Window {window.id}</CardTitle>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => removeWindow(window.id)}
                    >
                      Remove
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="text-sm font-medium">Area (sqft)</label>
                      <Input
                        type="number"
                        value={window.area}
                        onChange={e =>
                          updateWindow(window.id, { area: parseFloat(e.target.value) || 0 })
                        }
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium">SHGC</label>
                      <Input
                        type="number"
                        step="0.01"
                        value={window.shgc}
                        onChange={e =>
                          updateWindow(window.id, { shgc: parseFloat(e.target.value) || 0 })
                        }
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium">Orientation</label>
                      <select
                        className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm"
                        value={window.orientation}
                        onChange={e =>
                          updateWindow(window.id, {
                            orientation: e.target.value as 'N' | 'S' | 'E' | 'W',
                          })
                        }
                      >
                        <option value="N">North</option>
                        <option value="S">South</option>
                        <option value="E">East</option>
                        <option value="W">West</option>
                      </select>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </TabsContent>

      <TabsContent value="roof" className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Roof</CardTitle>
            <CardDescription>Enter roof specifications</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">Area (sqft)</label>
                <Input
                  type="number"
                  value={roof.area}
                  onChange={e =>
                    onChange({
                      ...assemblies,
                      walls: walls || [],
                      windows: windows || [],
                      roof: { ...roof, area: parseFloat(e.target.value) || 0 },
                    } as Assemblies)
                  }
                />
              </div>
              <div>
                <label className="text-sm font-medium">R-Value</label>
                <Input
                  type="number"
                  value={roof.rValue}
                  onChange={e =>
                    onChange({
                      ...assemblies,
                      walls: walls || [],
                      windows: windows || [],
                      roof: { ...roof, rValue: parseFloat(e.target.value) || 0 },
                    } as Assemblies)
                  }
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  )
}

