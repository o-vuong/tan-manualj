import { createFileRoute } from '@tanstack/react-router'
import { ForgotPasswordForm } from '../../components/auth/ForgotPasswordForm'
import { AuthLayout } from '../../components/auth/AuthLayout'

export const Route = createFileRoute('/auth/forgot-password')({
  component: ForgotPasswordPage,
})

function ForgotPasswordPage() {
  const handleSubmit = async (email: string) => {
    // TODO: Integrate with Better Auth
    console.log('Forgot password:', { email })
    // await auth.forgetPassword({ email })
  }

  return (
    <AuthLayout>
      <ForgotPasswordForm onSubmit={handleSubmit} />
    </AuthLayout>
  )
}

