import { useEffect, useState } from 'react'
import { useRouter } from '@tanstack/react-router'
import { getCurrentUser } from '../../lib/auth/middleware'
import * as React from 'react'

interface ProtectedRouteProps {
  children: React.ReactNode
  requiredRole?: 'user' | 'admin'
  redirectTo?: string
}

export function ProtectedRoute({
  children,
  requiredRole = 'user',
  redirectTo = '/auth/login',
}: ProtectedRouteProps) {
  const router = useRouter()
  const [isAuthorized, setIsAuthorized] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    async function checkAuth() {
      try {
        const user = await getCurrentUser()
        if (!user) {
          router.navigate({ to: redirectTo })
          return
        }

        if (requiredRole === 'admin' && user.role !== 'admin') {
          router.navigate({ to: redirectTo })
          return
        }

        setIsAuthorized(true)
      } catch {
        router.navigate({ to: redirectTo })
      } finally {
        setIsLoading(false)
      }
    }

    checkAuth()
  }, [requiredRole, redirectTo, router])

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-muted-foreground">Loading...</div>
      </div>
    )
  }

  if (!isAuthorized) {
    return null
  }

  return <>{children}</>
}

