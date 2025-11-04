import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs'
import { ConductionFormula } from './FormulaDisplay/ConductionFormula'
import { SolarFormula } from './FormulaDisplay/SolarFormula'
import { InfiltrationFormula } from './FormulaDisplay/InfiltrationFormula'
import { InternalGainsFormula } from './FormulaDisplay/InternalGainsFormula'
import { DuctLossFormula } from './FormulaDisplay/DuctLossFormula'
import { TotalLoadFormula } from './FormulaDisplay/TotalLoadFormula'
import type { LocationResolveResponse } from '@shared-types'
import type { ManualJInputs, CalculationResults } from '@calc-engine'

interface FormulaDisplayProps {
  inputs: ManualJInputs
  results: CalculationResults
  locationData: LocationResolveResponse | null
}

export function FormulaDisplay({ inputs, results, locationData }: FormulaDisplayProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Formulas</CardTitle>
        <CardDescription>Manual J v8 calculation formulas with live values</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="conduction" className="space-y-4">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-3">
            <TabsTrigger value="conduction">Conduction</TabsTrigger>
            <TabsTrigger value="solar">Solar</TabsTrigger>
            <TabsTrigger value="infiltration">Infiltration</TabsTrigger>
            <TabsTrigger value="internal">Internal Gains</TabsTrigger>
            <TabsTrigger value="ducts">Duct Losses</TabsTrigger>
            <TabsTrigger value="total">Total Load</TabsTrigger>
          </TabsList>

          <TabsContent value="conduction">
            <ConductionFormula inputs={inputs} results={results} locationData={locationData} />
          </TabsContent>

          <TabsContent value="solar">
            <SolarFormula inputs={inputs} results={results} locationData={locationData} />
          </TabsContent>

          <TabsContent value="infiltration">
            <InfiltrationFormula
              inputs={inputs}
              results={results}
              locationData={locationData}
            />
          </TabsContent>

          <TabsContent value="internal">
            <InternalGainsFormula
              inputs={inputs}
              results={results}
              locationData={locationData}
            />
          </TabsContent>

          <TabsContent value="ducts">
            <DuctLossFormula inputs={inputs} results={results} locationData={locationData} />
          </TabsContent>

          <TabsContent value="total">
            <TotalLoadFormula inputs={inputs} results={results} locationData={locationData} />
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}

