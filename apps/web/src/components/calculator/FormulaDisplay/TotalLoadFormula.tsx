import { FormulaCard } from './FormulaCard'
import type { LocationResolveResponse } from '@shared-types'
import type { ManualJInputs, CalculationResults } from '@calc-engine'

interface TotalLoadFormulaProps {
  inputs: ManualJInputs
  results: CalculationResults
  locationData: LocationResolveResponse | null
}

export function TotalLoadFormula({
  inputs,
  results,
  locationData,
}: TotalLoadFormulaProps) {
  return (
    <div className="space-y-4">
      <FormulaCard
        title="Total Cooling Load"
        description="Sum of all cooling load components"
        formula="Q_cooling = Q_conduction + Q_solar + Q_infiltration + Q_internal + Q_duct"
        result={`${results.coolingBTUh.toFixed(0)} BTU/h`}
      >
        <div className="space-y-2 text-sm">
          <div>
            <strong>Sensible Load:</strong> {results.sensibleBTUh.toFixed(0)} BTU/h
          </div>
          <div>
            <strong>Latent Load:</strong> {results.latentBTUh.toFixed(0)} BTU/h
          </div>
          <div>
            <strong>Total:</strong> {results.coolingBTUh.toFixed(0)} BTU/h
          </div>
          <div>
            <strong>Tonnage:</strong> {results.tonnage.toFixed(2)} tons
          </div>
          <div>
            <strong>CFM:</strong> {results.cfm.toFixed(0)} CFM
          </div>
        </div>
      </FormulaCard>

      <FormulaCard
        title="Total Heating Load"
        description="Sum of all heating load components"
        formula="Q_heating = Q_conduction + Q_infiltration - Q_internal + Q_duct"
        result={`${results.heatingBTUh.toFixed(0)} BTU/h`}
      />
    </div>
  )
}

