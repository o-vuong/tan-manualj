// Example: RegisterForm using TanStack Form properly
// This demonstrates the TanStack Form equivalent of useState-based forms

import { useCallback } from 'react'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'
import { useAppForm, AppField } from '../ui/tanstack-form-field'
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
  // TanStack Form manages all state internally - no useState needed!
  const form = useAppForm<RegisterFormData>({
    defaultValues: {
      name: '',
      email: '',
      password: '',
    },
    validators: {
      // Form-level validation on submit
      onDynamic: RegisterSchema,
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
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name field - optional, no validation */}
          <AppField form={form} name="name">
            {field => (
              <field.Field className="space-y-1.5">
                <field.FieldLabel>Name (optional)</field.FieldLabel>
                <field.FieldControl>
                  <Input
                    placeholder="John Doe"
                    value={(field.state?.value ?? '') as string}
                    onChange={e => field.handleChange(e.target.value)}
                    onBlur={field.handleBlur}
                    disabled={isLoading}
                    autoComplete="name"
                  />
                </field.FieldControl>
              </field.Field>
            )}
          </AppField>

          {/* Email field - with validation */}
          <AppField
            form={form}
            name="email"
            validators={{
              onBlur: ({ value }) => {
                const result = RegisterSchema.shape.email.safeParse(value)
                if (!result.success) {
                  return result.error.issues[0]?.message
                }
                return undefined
              },
            }}
          >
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
                    autoComplete="email"
                  />
                </field.FieldControl>
                {field.state.meta.errors.length > 0 && (
                  <field.FieldError>{field.state.meta.errors[0]}</field.FieldError>
                )}
              </field.Field>
            )}
          </AppField>

          {/* Password field - with validation */}
          <AppField
            form={form}
            name="password"
            validators={{
              onBlur: ({ value }) => {
                const result = RegisterSchema.shape.password.safeParse(value)
                if (!result.success) {
                  return result.error.issues[0]?.message
                }
                return undefined
              },
            }}
          >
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
                    autoComplete="new-password"
                  />
                </field.FieldControl>
                <field.FieldDescription>Must be at least 8 characters</field.FieldDescription>
                {field.state.meta.errors.length > 0 && (
                  <field.FieldError>{field.state.meta.errors[0]}</field.FieldError>
                )}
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
      </CardContent>
    </Card>
  )
}

