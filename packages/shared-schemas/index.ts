/**
 * Shared Zod validation schemas
 */
import { z } from 'zod'
import type { CalculationInputs, ClimateVariables } from '@shared-types'

// Calculation input schemas
export const RoomSchema = z.object({
  id: z.string(),
  name: z.string(),
  area: z.number().positive(),
  height: z.number().positive(),
  occupancy: z.number().nonnegative().optional(),
})

export const WallSchema = z.object({
  id: z.string(),
  area: z.number().positive(),
  rValue: z.number().positive(),
  orientation: z.enum(['N', 'S', 'E', 'W']),
})

export const WindowSchema = z.object({
  id: z.string(),
  area: z.number().positive(),
  shgc: z.number().min(0).max(1),
  orientation: z.enum(['N', 'S', 'E', 'W']),
})

export const RoofSchema = z.object({
  area: z.number().positive(),
  rValue: z.number().positive(),
})

export const InfiltrationSchema = z.object({
  class: z.enum(['Tight', 'Average', 'Loose']),
  airChangesPerHour: z.number().nonnegative(),
})

export const InternalGainsSchema = z.object({
  occupants: z.number().nonnegative(),
  lighting: z.number().nonnegative(),
  appliances: z.number().nonnegative(),
})

export const SetpointsSchema = z.object({
  heating: z.number(),
  cooling: z.number(),
})

export const CalculationInputsSchema: z.ZodType<CalculationInputs> = z.object({
  location: z.object({
    zip: z.string(),
    climateRefId: z.string(),
  }),
  rooms: z.array(RoomSchema),
  assemblies: z.object({
    walls: z.array(WallSchema),
    windows: z.array(WindowSchema),
    roof: RoofSchema,
    floor: RoofSchema.optional(),
  }),
  infiltration: InfiltrationSchema,
  internalGains: InternalGainsSchema,
  setpoints: SetpointsSchema,
})

export const ClimateVariablesSchema: z.ZodType<ClimateVariables> = z.object({
  designHeatDBF: z.number(),
  designCoolDBF: z.number(),
  designCoolWB: z.number(),
  designHeatWindspeed: z.number(),
  designCoolWindspeed: z.number(),
  designCoolCoincidentWB: z.number(),
})

export const LocationResolveResponseSchema = z.object({
  climateRefId: z.string(),
  variables: ClimateVariablesSchema,
  revision: z.string(),
})

