import { FormulaCard } from './FormulaCard'
import type { LocationResolveResponse } from '@shared-types'
import type { ManualJInputs, CalculationResults } from '@calc-engine'

interface SolarFormulaProps {
  inputs: ManualJInputs
  results: CalculationResults
  locationData: LocationResolveResponse | null
}

export function SolarFormula({ inputs, results, locationData }: SolarFormulaProps) {
  const totalWindowArea =
    inputs.assemblies.windows?.reduce((sum, window) => sum + window.area, 0) || 0
  const avgSHGC =
    inputs.assemblies.windows && inputs.assemblies.windows.length > 0
      ? inputs.assemblies.windows.reduce((sum, window) => sum + window.shgc, 0) /
        inputs.assemblies.windows.length
      : 0.5

  // Simplified SHGF values (in real implementation, these come from climate data)
  const avgSHGF = 150 // Simplified average

  const solarGain = totalWindowArea * avgSHGC * avgSHGF

  return (
    <FormulaCard
      title="Solar Gain Formula"
      description="Heat gain from solar radiation through windows"
      formula="Q = A × SHGC × SHGF"
      calculation={`Q = ${totalWindowArea.toFixed(0)} sqft × ${avgSHGC.toFixed(2)} × ${avgSHGF.toFixed(
        0
      )} BTU/(h·sqft) = ${solarGain.toFixed(0)} BTU/h`}
      result={`${solarGain.toFixed(0)} BTU/h`}
    >
      <div className="space-y-2 text-sm">
        <div>
          <strong>A:</strong> Total window area = {totalWindowArea.toFixed(0)} sqft
        </div>
        <div>
          <strong>SHGC:</strong> Solar Heat Gain Coefficient = {avgSHGC.toFixed(2)}
        </div>
        <div>
          <strong>SHGF:</strong> Solar Heat Gain Factor = {avgSHGF.toFixed(0)} BTU/(h·sqft)
        </div>
      </div>
    </FormulaCard>
  )
}

