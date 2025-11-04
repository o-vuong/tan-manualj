import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { LoginForm } from '../../components/auth/LoginForm'
import { AuthLayout } from '../../components/auth/AuthLayout'

export const Route = createFileRoute('/auth/login')({
  component: LoginPage,
})

function LoginPage() {
  const [isLoading, setIsLoading] = useState(false)

  const handleLogin = async (email: string, password: string) => {
    setIsLoading(true)
    try {
      // TODO: Integrate with Better Auth
      console.log('Login:', { email, password })
      // await auth.signIn.email({ email, password })
      // Redirect to dashboard
      window.location.href = '/dashboard'
    } catch (error) {
      console.error('Login failed:', error)
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  const handleSwitchToRegister = () => {
    window.location.href = '/auth/register'
  }

  return (
    <AuthLayout>
      <LoginForm
        onSubmit={handleLogin}
        onSwitchToRegister={handleSwitchToRegister}
        isLoading={isLoading}
      />
    </AuthLayout>
  )
}

