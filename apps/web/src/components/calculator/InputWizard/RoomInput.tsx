import { Button } from '../../ui/button'
import { Input } from '../../ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../ui/table'
import type { Room } from '@shared-types'

interface RoomInputProps {
  rooms: Room[]
  onChange: (rooms: Room[]) => void
}

export function RoomInput({ rooms, onChange }: RoomInputProps) {
  const addRoom = () => {
    const newRoom: Room = {
      id: `room-${Date.now()}`,
      name: `Room ${rooms.length + 1}`,
      area: 0,
      height: 8,
    }
    onChange([...rooms, newRoom])
  }

  const removeRoom = (id: string) => {
    onChange(rooms.filter(room => room.id !== id))
  }

  const updateRoom = (id: string, updates: Partial<Room>) => {
    onChange(
      rooms.map(room => (room.id === id ? { ...room, ...updates } : room))
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-lg font-semibold">Rooms</h3>
          <p className="text-sm text-muted-foreground">
            Add rooms and their dimensions
          </p>
        </div>
        <Button onClick={addRoom}>Add Room</Button>
      </div>

      {rooms.length === 0 ? (
        <Card>
          <CardContent className="py-8 text-center">
            <p className="text-muted-foreground">No rooms added yet</p>
            <Button onClick={addRoom} className="mt-4">
              Add First Room
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {rooms.map((room, index) => (
            <Card key={room.id}>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle>{room.name}</CardTitle>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => removeRoom(room.id)}
                  >
                    Remove
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">Room Name</label>
                    <Input
                      value={room.name}
                      onChange={e => updateRoom(room.id, { name: e.target.value })}
                      placeholder="Living Room"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Area (sqft)</label>
                    <Input
                      type="number"
                      value={room.area}
                      onChange={e =>
                        updateRoom(room.id, { area: parseFloat(e.target.value) || 0 })
                      }
                      placeholder="0"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Height (ft)</label>
                    <Input
                      type="number"
                      value={room.height}
                      onChange={e =>
                        updateRoom(room.id, { height: parseFloat(e.target.value) || 0 })
                      }
                      placeholder="8"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Occupancy (optional)</label>
                    <Input
                      type="number"
                      value={room.occupancy || ''}
                      onChange={e =>
                        updateRoom(room.id, {
                          occupancy: e.target.value ? parseInt(e.target.value) : undefined,
                        })
                      }
                      placeholder="0"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {rooms.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Summary</CardTitle>
            <CardDescription>Total building dimensions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Total Area</p>
                <p className="text-2xl font-bold">
                  {rooms.reduce((sum, room) => sum + room.area, 0).toFixed(0)} sqft
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Volume</p>
                <p className="text-2xl font-bold">
                  {rooms
                    .reduce((sum, room) => sum + room.area * room.height, 0)
                    .toFixed(0)}{' '}
                  cuft
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Number of Rooms</p>
                <p className="text-2xl font-bold">{rooms.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

