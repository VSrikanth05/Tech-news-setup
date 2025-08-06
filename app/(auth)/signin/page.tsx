import { Metadata } from 'next'
import { SignInForm } from '@/components/auth/signin-form'
import { AuthLayout } from '@/components/auth/auth-layout'

export const metadata: Metadata = {
  title: 'Sign In - Tech News Hub',
  description: 'Sign in to your Tech News Hub account to access personalized content and features.',
}

export default function SignInPage() {
  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to your account to continue"
      showSocialAuth={true}
    >
      <SignInForm />
    </AuthLayout>
  )
}
