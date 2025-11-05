import { useCallback } from 'react'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'
import { useAppForm, AppForm, AppField } from '../ui/tanstack-form-field'
import { z } from 'zod'

interface RegisterFormProps {
  onSubmit: (email: string, password: string, name?: string) => Promise<void>
  onSwitchToLogin?: () => void
  isLoading?: boolean
}

const RegisterSchema = z.object({
  name: z.string().default(''),
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
})

type RegisterFormData = z.infer<typeof RegisterSchema>

export function RegisterForm({ onSubmit, onSwitchToLogin, isLoading = false }: RegisterFormProps) {
  const form = useAppForm<RegisterFormData>({
    defaultValues: {
      name: '',
      email: '',
      password: '',
    },
    validators: {
      onBlur: RegisterSchema,
    },
    onSubmit: async ({ name, email, password }) => {
      await onSubmit(email, password, name || undefined)
    },
  })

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
        <CardTitle>Create Account</CardTitle>
        <CardDescription>Sign up to save and manage your calculations</CardDescription>
      </CardHeader>
      <CardContent>
        <AppForm>
          <form onSubmit={handleSubmit} className="space-y-4">
            <form.Field
              name="name"
              defaultValue=""
            >
              {field => (
                <div className="space-y-1.5">
                  <label htmlFor={field.name} className="text-sm font-medium">
                    Name (optional)
                  </label>
                  <div>
                    <Input
                      id={field.name}
                      placeholder="John Doe"
                      value={field.state?.value ?? ''}
                      onChange={(e) => field.handleChange(e.target.value)}
                      onBlur={field.handleBlur}
                      disabled={isLoading}
                    />
                  </div>
                  {field.state?.errors && field.state.errors.length > 0 && (
                    <p className="text-sm text-destructive">{field.state.errors[0]}</p>
                  )}
                </div>
              )}
            </form.Field>
            <AppField form={form} name="email">
              {field => (
                <field.Field className="space-y-1.5">
                  <field.FieldLabel>Email</field.FieldLabel>
                  <field.FieldControl>
                    <Input
                      type="email"
                      placeholder="you@example.com"
                      value={(field.state?.value ?? '') as string}
                      onChange={e => field.handleChange(e.target.value)}
                      onBlur={field.handleBlur}
                      disabled={isLoading}
                    />
                  </field.FieldControl>
                  <field.FieldError />
                </field.Field>
              )}
            </AppField>
            <AppField form={form} name="password">
              {field => (
                <field.Field className="space-y-1.5">
                  <field.FieldLabel>Password</field.FieldLabel>
                  <field.FieldControl>
                    <Input
                      type="password"
                      placeholder="••••••••"
                      value={(field.state?.value ?? '') as string}
                      onChange={e => field.handleChange(e.target.value)}
                      onBlur={field.handleBlur}
                      disabled={isLoading}
                    />
                  </field.FieldControl>
                  <field.FieldDescription>Must be at least 8 characters</field.FieldDescription>
                  <field.FieldError />
                </field.Field>
              )}
            </AppField>
            <Button
              type="submit"
              className="w-full"
              disabled={isLoading || form.state.isSubmitting}
            >
              {isLoading || form.state.isSubmitting ? 'Creating account...' : 'Create Account'}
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
        </AppForm>
      </CardContent>
    </Card>
  )
}
