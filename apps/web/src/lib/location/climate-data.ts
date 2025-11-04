/**
 * Climate data retrieval and management
 */
import { prisma } from '../db'
import type { ClimateVariables } from '@shared-types'

export interface ClimateData {
  climateRefId: string
  variables: ClimateVariables
  revision: string
}

/**
 * Get climate data by ZIP code
 */
export async function getClimateDataByZip(zip: string): Promise<ClimateData> {
  // Normalize ZIP (remove +4 extension)
  const normalizedZip = zip.split('-')[0]

  // Find climate reference for this ZIP
  const climateRef = await prisma.climateRef.findFirst({
    where: {
      zip: normalizedZip,
    },
    orderBy: {
      revision: 'desc', // Get latest revision
    },
  })

  if (!climateRef) {
    throw new Error(`No climate data found for ZIP code: ${normalizedZip}`)
  }

  return {
    climateRefId: climateRef.id,
    variables: climateRef.variables as ClimateVariables,
    revision: climateRef.revision,
  }
}

/**
 * Get climate data by climate reference ID
 */
export async function getClimateDataById(
  climateRefId: string
): Promise<ClimateData> {
  const climateRef = await prisma.climateRef.findUnique({
    where: {
      id: climateRefId,
    },
  })

  if (!climateRef) {
    throw new Error(`Climate reference not found: ${climateRefId}`)
  }

  return {
    climateRefId: climateRef.id,
    variables: climateRef.variables as ClimateVariables,
    revision: climateRef.revision,
  }
}

/**
 * Get climate data with revision
 */
export async function getClimateDataByRevision(
  zip: string,
  revision: string
): Promise<ClimateData> {
  const normalizedZip = zip.split('-')[0]

  const climateRef = await prisma.climateRef.findUnique({
    where: {
      zip_revision: {
        zip: normalizedZip,
        revision,
      },
    },
  })

  if (!climateRef) {
    throw new Error(
      `Climate data not found for ZIP ${normalizedZip}, revision ${revision}`
    )
  }

  return {
    climateRefId: climateRef.id,
    variables: climateRef.variables as ClimateVariables,
    revision: climateRef.revision,
  }
}

