import {
  useReactTable,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  getPaginationRowModel,
  flexRender,
  type ColumnDef,
  type SortingState,
  type ColumnFiltersState,
} from '@tanstack/react-table'
import { useState } from 'react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../ui/table'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import type { CalculationResults } from '@calc-engine'

interface ResultsTableProps {
  data: CalculationResults
}

interface RoomResult {
  roomName: string
  coolingBTUh: number
  heatingBTUh: number
  sensibleBTUh: number
  latentBTUh: number
}

export function ResultsTable({ data }: ResultsTableProps) {
  const [sorting, setSorting] = useState<SortingState>([])
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState('')

  // Transform calculation results into table data
  const tableData: RoomResult[] = Object.entries(data.rooms || {}).map(([roomName, roomData]) => ({
    roomName,
    coolingBTUh: roomData.coolingBTUh || 0,
    heatingBTUh: roomData.heatingBTUh || 0,
    sensibleBTUh: roomData.sensibleBTUh || 0,
    latentBTUh: roomData.latentBTUh || 0,
  }))

  const columns: ColumnDef<RoomResult>[] = [
    {
      accessorKey: 'roomName',
      header: 'Room',
      cell: info => info.getValue(),
    },
    {
      accessorKey: 'coolingBTUh',
      header: 'Cooling Load (BTU/h)',
      cell: info => (info.getValue() as number).toFixed(0),
    },
    {
      accessorKey: 'heatingBTUh',
      header: 'Heating Load (BTU/h)',
      cell: info => (info.getValue() as number).toFixed(0),
    },
    {
      accessorKey: 'sensibleBTUh',
      header: 'Sensible (BTU/h)',
      cell: info => (info.getValue() as number).toFixed(0),
    },
    {
      accessorKey: 'latentBTUh',
      header: 'Latent (BTU/h)',
      cell: info => (info.getValue() as number).toFixed(0),
    },
  ]

  const table = useReactTable({
    data: tableData,
    columns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    onGlobalFilterChange: setGlobalFilter,
    globalFilterFn: 'includesString',
    state: {
      sorting,
      columnFilters,
      globalFilter,
    },
  })

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <Input
          placeholder="Filter rooms..."
          value={globalFilter ?? ''}
          onChange={e => setGlobalFilter(String(e.target.value))}
          className="max-w-sm"
        />
      </div>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map(headerGroup => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map(header => (
                  <TableHead key={header.id}>
                    {header.isPlaceholder
                      ? null
                      : flexRender(header.column.columnDef.header, header.getContext())}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map(row => (
                <TableRow key={row.id} data-state={row.getIsSelected() && 'selected'}>
                  {row.getVisibleCells().map(cell => (
                    <TableCell key={cell.id}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length} className="h-24 text-center">
                  No results found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <div className="flex items-center justify-end space-x-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => table.previousPage()}
          disabled={!table.getCanPreviousPage()}
        >
          Previous
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => table.nextPage()}
          disabled={!table.getCanNextPage()}
        >
          Next
        </Button>
      </div>
      <div className="text-sm text-muted-foreground">
        Showing {table.getRowModel().rows.length} of {tableData.length} rooms
      </div>
    </div>
  )
}

