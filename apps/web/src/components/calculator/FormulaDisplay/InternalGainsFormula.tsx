import { FormulaCard } from './FormulaCard'
import type { LocationResolveResponse } from '@shared-types'
import type { ManualJInputs, CalculationResults } from '@calc-engine'

interface InternalGainsFormulaProps {
  inputs: ManualJInputs
  results: CalculationResults
  locationData: LocationResolveResponse | null
}

export function InternalGainsFormula({
  inputs,
  results,
  locationData,
}: InternalGainsFormulaProps) {
  const occupants = inputs.internalGains.occupants
  const lighting = inputs.internalGains.lighting
  const appliances = inputs.internalGains.appliances

  const occupantGain = occupants * 250 // ~250 BTU/h per person
  const lightingGain = lighting * 3.41 // 3.41 BTU/h per watt
  const applianceGain = appliances * 3.41 // 3.41 BTU/h per watt

  const totalGain = occupantGain + lightingGain + applianceGain

  return (
    <FormulaCard
      title="Internal Gains Formula"
      description="Heat gain from occupants, lighting, and appliances"
      formula="Q = Q_occupants + Q_lighting + Q_appliances"
      calculation={`Q = (${occupants} × 250) + (${lighting} × 3.41) + (${appliances} × 3.41) = ${occupantGain.toFixed(
        0
      )} + ${lightingGain.toFixed(0)} + ${applianceGain.toFixed(0)} = ${totalGain.toFixed(
        0
      )} BTU/h`}
      result={`${totalGain.toFixed(0)} BTU/h`}
    >
      <div className="space-y-2 text-sm">
        <div>
          <strong>Occupants:</strong> {occupants} × 250 BTU/h = {occupantGain.toFixed(0)} BTU/h
        </div>
        <div>
          <strong>Lighting:</strong> {lighting} W × 3.41 BTU/h per watt = {lightingGain.toFixed(
            0
          )}{' '}
          BTU/h
        </div>
        <div>
          <strong>Appliances:</strong> {appliances} W × 3.41 BTU/h per watt = {applianceGain.toFixed(
            0
          )}{' '}
          BTU/h
        </div>
      </div>
    </FormulaCard>
  )
}

