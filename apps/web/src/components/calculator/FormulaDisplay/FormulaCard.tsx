import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../ui/card'
import type { ReactNode } from 'react'

interface FormulaCardProps {
  title: string
  description?: string
  formula: string
  calculation?: string
  result?: string
  children?: ReactNode
}

export function FormulaCard({
  title,
  description,
  formula,
  calculation,
  result,
  children,
}: FormulaCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="rounded-lg bg-muted p-4 font-mono text-sm">
          <div className="font-semibold mb-2">Formula:</div>
          <div>{formula}</div>
        </div>

        {calculation && (
          <div className="rounded-lg bg-muted/50 p-4 font-mono text-sm">
            <div className="font-semibold mb-2">Calculation:</div>
            <div>{calculation}</div>
          </div>
        )}

        {result && (
          <div className="rounded-lg bg-primary/10 p-4">
            <div className="font-semibold mb-2">Result:</div>
            <div className="text-2xl font-bold">{result}</div>
          </div>
        )}

        {children}
      </CardContent>
    </Card>
  )
}

