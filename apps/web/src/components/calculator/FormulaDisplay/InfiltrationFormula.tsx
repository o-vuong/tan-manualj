import { FormulaCard } from './FormulaCard'
import type { LocationResolveResponse } from '@shared-types'
import type { ManualJInputs, CalculationResults } from '@calc-engine'

interface InfiltrationFormulaProps {
  inputs: ManualJInputs
  results: CalculationResults
  locationData: LocationResolveResponse | null
}

export function InfiltrationFormula({
  inputs,
  results,
  locationData,
}: InfiltrationFormulaProps) {
  const totalVolume = inputs.rooms.reduce(
    (sum, room) => sum + room.area * room.height,
    0
  )

  const coolingDeltaT = locationData
    ? locationData.variables.designCoolDBF - inputs.setpoints.cooling
    : 0
  const heatingDeltaT = locationData
    ? inputs.setpoints.heating - locationData.variables.designHeatDBF
    : 0

  const ach = inputs.infiltration.airChangesPerHour
  const cf = 0.018 // Heat capacity of air (BTU/(cuft·°F))

  const coolingQ = totalVolume * ach * cf * coolingDeltaT
  const heatingQ = totalVolume * ach * cf * heatingDeltaT

  return (
    <div className="space-y-4">
      <FormulaCard
        title="Infiltration Formula"
        description="Heat loss/gain from air infiltration"
        formula="Q = V × ACH × CF × ΔT"
        calculation={`Cooling: Q = ${totalVolume.toFixed(0)} cuft × ${ach.toFixed(
          2
        )} ACH × 0.018 BTU/(cuft·°F) × ${coolingDeltaT.toFixed(1)}°F = ${coolingQ.toFixed(
          0
        )} BTU/h`}
        result={`Cooling: ${coolingQ.toFixed(0)} BTU/h`}
      >
        <div className="space-y-2 text-sm">
          <div>
            <strong>V:</strong> Total volume = {totalVolume.toFixed(0)} cuft
          </div>
          <div>
            <strong>ACH:</strong> Air changes per hour = {ach.toFixed(2)}
          </div>
          <div>
            <strong>CF:</strong> Heat capacity of air = 0.018 BTU/(cuft·°F)
          </div>
          <div>
            <strong>ΔT:</strong> Temperature difference = {coolingDeltaT.toFixed(1)}°F (cooling),{' '}
            {heatingDeltaT.toFixed(1)}°F (heating)
          </div>
        </div>
      </FormulaCard>

      <FormulaCard
        title="Heating Infiltration"
        formula="Q = V × ACH × CF × ΔT"
        calculation={`Heating: Q = ${totalVolume.toFixed(0)} cuft × ${ach.toFixed(
          2
        )} ACH × 0.018 BTU/(cuft·°F) × ${heatingDeltaT.toFixed(1)}°F = ${heatingQ.toFixed(
          0
        )} BTU/h`}
        result={`Heating: ${heatingQ.toFixed(0)} BTU/h`}
      />
    </div>
  )
}

