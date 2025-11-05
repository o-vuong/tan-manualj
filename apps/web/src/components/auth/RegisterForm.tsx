import { useCallback, useState } from 'react'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'
import { z } from 'zod'

interface RegisterFormProps {
  onSubmit: (email: string, password: string, name?: string) => Promise<void>
  onSwitchToLogin?: () => void
  isLoading?: boolean
}

const RegisterSchema = z.object({
  name: z.string().optional(),
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
})

type RegisterFormData = z.infer<typeof RegisterSchema>

export function RegisterForm({ onSubmit, onSwitchToLogin, isLoading = false }: RegisterFormProps) {
  const [nameValue, setNameValue] = useState('')
  const [emailValue, setEmailValue] = useState('')
  const [passwordValue, setPasswordValue] = useState('')
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({})

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault()
      e.stopPropagation()

      // Validate form
      const validationResult = RegisterSchema.safeParse({
        name: nameValue,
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
      await onSubmit(emailValue, passwordValue, nameValue || undefined)
    },
    [nameValue, emailValue, passwordValue, onSubmit]
  )


  return (
    <Card>
      <CardHeader>
        <CardTitle>Create Account</CardTitle>
        <CardDescription>Sign up to save and manage your calculations</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="name-field" className="text-sm font-medium">
              Name (optional)
            </label>
            <div>
              <Input
                id="name-field"
                placeholder="John Doe"
                value={nameValue}
                onChange={e => setNameValue(e.target.value)}
                disabled={isLoading}
                autoComplete="name"
              />
            </div>
          </div>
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
                  const result = RegisterSchema.shape.email.safeParse(emailValue)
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
                  const result = RegisterSchema.shape.password.safeParse(passwordValue)
                  if (!result.success) {
                    setErrors(prev => ({ ...prev, password: result.error.errors[0]?.message }))
                  }
                }}
                disabled={isLoading}
                autoComplete="new-password"
              />
            </div>
            <p className="text-sm text-muted-foreground">Must be at least 8 characters</p>
            {errors.password && (
              <p className="text-sm text-destructive">{errors.password}</p>
            )}
          </div>
          <Button
            type="submit"
            className="w-full"
            disabled={isLoading}
          >
            {isLoading ? 'Creating account...' : 'Create Account'}
          </Button>
            {onSwitchToLogin && (
              <div className="text-center text-sm">
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={onSwitchToLogin}
                  className="text-primary hover:underline"
                >
                  Sign in
                </button>
              </div>
            )}
        </form>
      </CardContent>
    </Card>
  )
}
