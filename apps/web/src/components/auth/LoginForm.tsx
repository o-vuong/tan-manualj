import { useCallback, useState } from 'react'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'
import { z } from 'zod'

interface LoginFormProps {
  onSubmit: (email: string, password: string) => Promise<void>
  onSwitchToRegister?: () => void
  isLoading?: boolean
}

const LoginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(1, 'Password is required'),
})

type LoginFormData = z.infer<typeof LoginSchema>

export function LoginForm({ onSubmit, onSwitchToRegister, isLoading = false }: LoginFormProps) {
  const [emailValue, setEmailValue] = useState('')
  const [passwordValue, setPasswordValue] = useState('')
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({})

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault()
      e.stopPropagation()

      // Validate form
      const validationResult = LoginSchema.safeParse({
        email: emailValue,
        password: passwordValue,
      })

      if (!validationResult.success) {
        const newErrors: { email?: string; password?: string } = {}
        validationResult.error.errors.forEach(error => {
          if (error.path[0] === 'email') {
            newErrors.email = error.message
          } else if (error.path[0] === 'password') {
            newErrors.password = error.message
          }
        })
        setErrors(newErrors)
        return
      }

      setErrors({})
      await onSubmit(emailValue, passwordValue)
    },
    [emailValue, passwordValue, onSubmit]
  )

  return (
    <Card>
      <CardHeader>
        <CardTitle>Sign In</CardTitle>
        <CardDescription>Enter your credentials to access your account</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="email-field" className="text-sm font-medium">
              Email
            </label>
            <div>
              <Input
                id="email-field"
                type="email"
                placeholder="you@example.com"
                value={emailValue}
                onChange={e => {
                  setEmailValue(e.target.value)
                  if (errors.email) {
                    setErrors(prev => ({ ...prev, email: undefined }))
                  }
                }}
                onBlur={() => {
                  const result = LoginSchema.shape.email.safeParse(emailValue)
                  if (!result.success) {
                    setErrors(prev => ({ ...prev, email: result.error.errors[0]?.message }))
                  }
                }}
                disabled={isLoading}
                autoComplete="email"
              />
            </div>
            {errors.email && (
              <p className="text-sm text-destructive">{errors.email}</p>
            )}
          </div>
          <div className="space-y-1.5">
            <label htmlFor="password-field" className="text-sm font-medium">
              Password
            </label>
            <div>
              <Input
                id="password-field"
                type="password"
                placeholder="••••••••"
                value={passwordValue}
                onChange={e => {
                  setPasswordValue(e.target.value)
                  if (errors.password) {
                    setErrors(prev => ({ ...prev, password: undefined }))
                  }
                }}
                onBlur={() => {
                  const result = LoginSchema.shape.password.safeParse(passwordValue)
                  if (!result.success) {
                    setErrors(prev => ({ ...prev, password: result.error.errors[0]?.message }))
                  }
                }}
                disabled={isLoading}
                autoComplete="current-password"
              />
            </div>
            {errors.password && (
              <p className="text-sm text-destructive">{errors.password}</p>
            )}
          </div>
          <Button
            type="submit"
            className="w-full"
            disabled={isLoading}
          >
            {isLoading ? 'Signing in...' : 'Sign In'}
          </Button>
            {onSwitchToRegister && (
              <div className="text-center text-sm">
                Don't have an account?{' '}
                <button
                  type="button"
                  onClick={onSwitchToRegister}
                  className="text-primary hover:underline"
                >
                  Sign up
                </button>
              </div>
            )}
        </form>
      </CardContent>
    </Card>
  )
}
