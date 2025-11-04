import { FormulaCard } from './FormulaCard'
import type { LocationResolveResponse } from '@shared-types'
import type { ManualJInputs, CalculationResults } from '@calc-engine'

interface DuctLossFormulaProps {
  inputs: ManualJInputs
  results: CalculationResults
  locationData: LocationResolveResponse | null
}

export function DuctLossFormula({
  inputs,
  results,
  locationData,
}: DuctLossFormulaProps) {
  const totalLoad = Math.max(results.coolingBTUh, results.heatingBTUh)
  const efficiency = 0.8 // 80% efficiency
  const ductLoss = totalLoad * (1 - efficiency)

  return (
    <FormulaCard
      title="Duct Loss Formula"
      description="Heat loss through ductwork"
      formula="Q_loss = Q_total × (1 - efficiency)"
      calculation={`Q_loss = ${totalLoad.toFixed(0)} BTU/h × (1 - ${efficiency.toFixed(
        2
      )}) = ${ductLoss.toFixed(0)} BTU/h`}
      result={`${ductLoss.toFixed(0)} BTU/h`}
    >
      <div className="space-y-2 text-sm">
        <div>
          <strong>Total Load:</strong> {totalLoad.toFixed(0)} BTU/h
        </div>
        <div>
          <strong>Efficiency:</strong> {(efficiency * 100).toFixed(0)}%
        </div>
        <div>
          <strong>Loss:</strong> {((1 - efficiency) * 100).toFixed(0)}% of total load
        </div>
      </div>
    </FormulaCard>
  )
}

