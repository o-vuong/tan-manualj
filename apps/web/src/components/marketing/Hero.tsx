import { Link } from '@tanstack/react-router'
import { Button } from '../ui/button'

export function Hero() {
  return (
    <section className="container mx-auto px-4 py-20 text-center">
      <h1 className="mb-6 text-5xl font-bold tracking-tight">
        Manual J v8 HVAC Load Calculator
      </h1>
      <p className="mb-8 text-xl text-muted-foreground">
        Professional-grade residential heating and cooling load calculations based on ACCA Manual
        J v8 standards. Fast, accurate, and compliant.
      </p>
      <div className="flex justify-center gap-4">
        <Link to="/calculator">
          <Button size="lg">Get Started</Button>
        </Link>
        <Link to="/features">
          <Button size="lg" variant="outline">
            Learn More
          </Button>
        </Link>
      </div>
    </section>
  )
}

