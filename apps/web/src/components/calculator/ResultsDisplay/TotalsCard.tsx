import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../ui/card'
import type { CalculationResults } from '@calc-engine'

interface TotalsCardProps {
  results: CalculationResults
}

export function TotalsCard({ results }: TotalsCardProps) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      <Card>
        <CardHeader>
          <CardTitle>Cooling Load</CardTitle>
          <CardDescription>Total cooling requirement</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-3xl font-bold">{results.coolingBTUh.toFixed(0)}</p>
          <p className="text-sm text-muted-foreground">BTU/h</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Heating Load</CardTitle>
          <CardDescription>Total heating requirement</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-3xl font-bold">{results.heatingBTUh.toFixed(0)}</p>
          <p className="text-sm text-muted-foreground">BTU/h</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Tonnage</CardTitle>
          <CardDescription>Required cooling capacity</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-3xl font-bold">{results.tonnage.toFixed(2)}</p>
          <p className="text-sm text-muted-foreground">tons</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>CFM</CardTitle>
          <CardDescription>Required airflow</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-3xl font-bold">{results.cfm.toFixed(0)}</p>
          <p className="text-sm text-muted-foreground">CFM</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Sensible Load</CardTitle>
          <CardDescription>Sensible cooling requirement</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-3xl font-bold">{results.sensibleBTUh.toFixed(0)}</p>
          <p className="text-sm text-muted-foreground">BTU/h</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Latent Load</CardTitle>
          <CardDescription>Latent cooling requirement</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-3xl font-bold">{results.latentBTUh.toFixed(0)}</p>
          <p className="text-sm text-muted-foreground">BTU/h</p>
        </CardContent>
      </Card>
    </div>
  )
}

