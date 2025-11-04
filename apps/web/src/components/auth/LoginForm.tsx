import { useCallback } from 'react'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'
import { useAppForm, createAppForm } from '../ui/tanstack-form-field'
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
  const form = useAppForm<LoginFormData>({
    defaultValues: {
      email: '',
      password: '',
    },
    validators: {
      onDynamic: LoginSchema,
    },
    onSubmit: async ({ email, password }) => {
      await onSubmit(email, password)
    },
  })

  const formComponents = createAppForm(form)

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault()
      e.stopPropagation()
      form.handleSubmit()
    },
    [form]
  )

  return (
    <Card>
      <CardHeader>
        <CardTitle>Sign In</CardTitle>
        <CardDescription>Enter your credentials to access your account</CardDescription>
      </CardHeader>
      <CardContent>
        <formComponents.AppForm>
          <form onSubmit={handleSubmit} className="space-y-4">
            <formComponents.AppField name="email">
              {field => (
                <field.Field className="space-y-1.5">
                  <field.FieldLabel>Email</field.FieldLabel>
                  <field.FieldControl>
                    <Input
                      type="email"
                      placeholder="you@example.com"
                      value={field.state.value}
                      onChange={e => field.handleChange(e.target.value)}
                      onBlur={field.handleBlur}
                      disabled={isLoading}
                    />
                  </field.FieldControl>
                  <field.FieldError />
                </field.Field>
              )}
            </formComponents.AppField>
            <formComponents.AppField name="password">
              {field => (
                <field.Field className="space-y-1.5">
                  <field.FieldLabel>Password</field.FieldLabel>
                  <field.FieldControl>
                    <Input
                      type="password"
                      placeholder="••••••••"
                      value={field.state.value}
                      onChange={e => field.handleChange(e.target.value)}
                      onBlur={field.handleBlur}
                      disabled={isLoading}
                    />
                  </field.FieldControl>
                  <field.FieldError />
                </field.Field>
              )}
            </formComponents.AppField>
            <Button
              type="submit"
              className="w-full"
              disabled={isLoading || form.state.isSubmitting}
            >
              {isLoading || form.state.isSubmitting ? 'Signing in...' : 'Sign In'}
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
        </formComponents.AppForm>
      </CardContent>
    </Card>
  )
}
