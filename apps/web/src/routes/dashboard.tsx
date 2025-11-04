import { createFileRoute } from '@tanstack/react-router'
import { PageWrapper } from '../components/layout/PageWrapper'
import { ProtectedRoute } from '../components/auth/ProtectedRoute'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'
import { Button } from '../components/ui/button'
import { Link } from '@tanstack/react-router'

export const Route = createFileRoute('/dashboard')({
  component: DashboardPage,
})

function DashboardPage() {
  return (
    <ProtectedRoute>
      <PageWrapper>
        <div className="container mx-auto px-4 py-8">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold">Dashboard</h1>
                <p className="text-muted-foreground">Manage your calculations and projects</p>
              </div>
              <Link to="/calculator">
                <Button>New Calculation</Button>
              </Link>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <Card>
                <CardHeader>
                  <CardTitle>Recent Calculations</CardTitle>
                  <CardDescription>Your latest calculations</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">No calculations yet</p>
                  <Link to="/calculator" className="mt-4 block">
                    <Button variant="outline" size="sm">
                      Start Calculation
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Projects</CardTitle>
                  <CardDescription>Organize your calculations</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">No projects yet</p>
                  <Button variant="outline" size="sm" className="mt-4">
                    Create Project
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Groups</CardTitle>
                  <CardDescription>Group related projects</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">No groups yet</p>
                  <Button variant="outline" size="sm" className="mt-4">
                    Create Group
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </PageWrapper>
    </ProtectedRoute>
  )
}

