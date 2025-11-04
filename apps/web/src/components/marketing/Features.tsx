import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'

const features = [
  {
    title: 'Manual J v8 Compliant',
    description: 'Calculations follow ACCA Manual J v8 standards for accurate results.',
  },
  {
    title: 'Local Processing',
    description: 'All calculations run locally in your browser for privacy and speed.',
  },
  {
    title: 'Export Reports',
    description: 'Export results as PDF or CSV for documentation and sharing.',
  },
  {
    title: 'Save & Organize',
    description: 'Save calculations, organize by projects, and track versions.',
  },
  {
    title: 'Formula Transparency',
    description: 'See the exact formulas and inputs used in each calculation.',
  },
  {
    title: 'Free to Use',
    description: 'Start calculating immediately - no account required.',
  },
]

export function Features() {
  return (
    <section className="container mx-auto px-4 py-16">
      <h2 className="mb-12 text-center text-3xl font-bold">Features</h2>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {features.map((feature, index) => (
          <Card key={index}>
            <CardHeader>
              <CardTitle>{feature.title}</CardTitle>
              <CardDescription>{feature.description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
    </section>
  )
}

