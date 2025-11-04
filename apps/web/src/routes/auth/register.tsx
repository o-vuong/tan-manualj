import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { RegisterForm } from '../../components/auth/RegisterForm'
import { AuthLayout } from '../../components/auth/AuthLayout'

export const Route = createFileRoute('/auth/register')({
  component: RegisterPage,
})

function RegisterPage() {
  const [isLoading, setIsLoading] = useState(false)

  const handleRegister = async (email: string, password: string, name?: string) => {
    setIsLoading(true)
    try {
      // TODO: Integrate with Better Auth
      console.log('Register:', { email, password, name })
      // await auth.signUp.email({ email, password, name })
      // Redirect to dashboard
      window.location.href = '/dashboard'
    } catch (error) {
      console.error('Registration failed:', error)
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  const handleSwitchToLogin = () => {
    window.location.href = '/auth/login'
  }

  return (
    <AuthLayout>
      <RegisterForm
        onSubmit={handleRegister}
        onSwitchToLogin={handleSwitchToLogin}
        isLoading={isLoading}
      />
    </AuthLayout>
  )
}

