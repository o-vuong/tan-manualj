import { FormulaCard } from './FormulaCard'
import type { LocationResolveResponse } from '@shared-types'
import type { ManualJInputs, CalculationResults } from '@calc-engine'

interface ConductionFormulaProps {
  inputs: ManualJInputs
  results: CalculationResults
  locationData: LocationResolveResponse | null
}

export function ConductionFormula({
  inputs,
  results,
  locationData,
}: ConductionFormulaProps) {
  const totalWallArea = inputs.assemblies.walls?.reduce((sum, wall) => sum + wall.area, 0) || 0
  const avgRValue =
    inputs.assemblies.walls && inputs.assemblies.walls.length > 0
      ? inputs.assemblies.walls.reduce((sum, wall) => sum + wall.rValue, 0) /
        inputs.assemblies.walls.length
      : 13

  const coolingDeltaT = locationData
    ? locationData.variables.designCoolDBF - inputs.setpoints.cooling
    : 0
  const heatingDeltaT = locationData
    ? inputs.setpoints.heating - locationData.variables.designHeatDBF
    : 0

  const coolingQ = totalWallArea > 0 ? (totalWallArea * coolingDeltaT) / avgRValue : 0
  const heatingQ = totalWallArea > 0 ? (totalWallArea * heatingDeltaT) / avgRValue : 0

  return (
    <div className="space-y-4">
      <FormulaCard
        title="Conduction Formula"
        description="Heat transfer through building envelope"
        formula="Q = A × ΔT / R"
        calculation={`Cooling: Q = ${totalWallArea.toFixed(0)} sqft × ${coolingDeltaT.toFixed(
          1
        )}°F / ${avgRValue.toFixed(1)} = ${coolingQ.toFixed(0)} BTU/h`}
        result={`Cooling: ${coolingQ.toFixed(0)} BTU/h`}
      >
        <div className="space-y-2 text-sm">
          <div>
            <strong>A:</strong> Total wall area = {totalWallArea.toFixed(0)} sqft
          </div>
          <div>
            <strong>ΔT:</strong> Temperature difference = {coolingDeltaT.toFixed(1)}°F (cooling),{' '}
            {heatingDeltaT.toFixed(1)}°F (heating)
          </div>
          <div>
            <strong>R:</strong> Average R-value = {avgRValue.toFixed(1)}
          </div>
        </div>
      </FormulaCard>

      <FormulaCard
        title="Heating Conduction"
        formula="Q = A × ΔT / R"
        calculation={`Heating: Q = ${totalWallArea.toFixed(0)} sqft × ${heatingDeltaT.toFixed(
          1
        )}°F / ${avgRValue.toFixed(1)} = ${heatingQ.toFixed(0)} BTU/h`}
        result={`Heating: ${heatingQ.toFixed(0)} BTU/h`}
      />
    </div>
  )
}

