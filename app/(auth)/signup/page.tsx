import { Metadata } from 'next'
import { SignUpForm } from '@/components/auth/signup-form'
import { AuthLayout } from '@/components/auth/auth-layout'

export const metadata: Metadata = {
  title: 'Sign Up - Tech News Hub',
  description: 'Create your Tech News Hub account to get personalized tech news and join our community.',
}

export default function SignUpPage() {
  return (
    <AuthLayout
      title="Create your account"
      subtitle="Join thousands of tech enthusiasts staying informed"
      showSocialAuth={true}
    >
      <SignUpForm />
    </AuthLayout>
  )
}
