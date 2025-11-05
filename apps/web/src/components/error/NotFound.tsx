import { Link } from '@tanstack/react-router'
import { Button } from '../ui/button'
import { PageWrapper } from '../layout/PageWrapper'

export function NotFound() {
  return (
    <PageWrapper>
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-6xl font-bold text-primary mb-4">404</h1>
          <h2 className="text-2xl font-semibold mb-4">Page Not Found</h2>
          <p className="text-muted-foreground mb-8 max-w-md">
            The page you're looking for doesn't exist or has been moved.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Button asChild>
              <Link to="/">Go Home</Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/calculator">Try Calculator</Link>
            </Button>
          </div>
        </div>
      </div>
    </PageWrapper>
  )
}

