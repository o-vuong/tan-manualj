import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'

const benefits = [
  {
    title: 'Accurate Calculations',
    description:
      'Get precise heating and cooling load calculations that meet industry standards.',
  },
  {
    title: 'Time Savings',
    description: 'Complete complex calculations in minutes instead of hours.',
  },
  {
    title: 'Professional Reports',
    description: 'Generate professional PDF reports for clients and documentation.',
  },
  {
    title: 'Cloud Sync',
    description: 'Access your calculations from anywhere when signed in.',
  },
]

export function Benefits() {
  return (
    <section className="container mx-auto px-4 py-16">
      <h2 className="mb-12 text-center text-3xl font-bold">Benefits</h2>
      <div className="grid gap-6 md:grid-cols-2">
        {benefits.map((benefit, index) => (
          <Card key={index}>
            <CardHeader>
              <CardTitle>{benefit.title}</CardTitle>
              <CardDescription>{benefit.description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
    </section>
  )
}

