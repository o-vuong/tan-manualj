import { createFileRoute } from '@tanstack/react-router'
import { ResetPasswordForm } from '../../components/auth/ResetPasswordForm'
import { AuthLayout } from '../../components/auth/AuthLayout'

export const Route = createFileRoute('/auth/reset-password')({
  component: ResetPasswordPage,
  validateSearch: (search: Record<string, unknown>) => {
    return {
      token: (search.token as string) || '',
    }
  },
})

function ResetPasswordPage() {
  const { token } = Route.useSearch()

  const handleSubmit = async (password: string) => {
    // TODO: Integrate with Better Auth
    console.log('Reset password:', { token, password })
    // await auth.resetPassword({ token, password })
    // Redirect to login
    window.location.href = '/auth/login'
  }

  return (
    <AuthLayout>
      <ResetPasswordForm onSubmit={handleSubmit} token={token} />
    </AuthLayout>
  )
}

