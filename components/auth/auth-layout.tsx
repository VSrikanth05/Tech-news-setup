import Link from 'next/link'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Newspaper, Github, Mail } from 'lucide-react'
import { GoogleIcon } from '@/components/icons/google-icon'

interface AuthLayoutProps {
  children: React.ReactNode
  title: string
  subtitle: string
  showSocialAuth?: boolean
}

export function AuthLayout({ children, title, subtitle, showSocialAuth = false }: AuthLayoutProps) {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-md mx-auto">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center space-x-2">
            <Newspaper className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold">Tech News Hub</span>
          </Link>
        </div>

        <Card>
          <CardHeader className="text-center space-y-2">
            <h1 className="text-2xl font-bold">{title}</h1>
            <p className="text-muted-foreground">{subtitle}</p>
          </CardHeader>
          
          <CardContent className="space-y-6">
            {showSocialAuth && (
              <>
                <div className="space-y-3">
                  <Button variant="outline" className="w-full" size="lg">
                    <GoogleIcon className="mr-2 h-4 w-4" />
                    Continue with Google
                  </Button>
                  <Button variant="outline" className="w-full" size="lg">
                    <Github className="mr-2 h-4 w-4" />
                    Continue with GitHub
                  </Button>
                </div>
                
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <Separator />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-background px-2 text-muted-foreground">
                      Or continue with email
                    </span>
                  </div>
                </div>
              </>
            )}

            {children}
          </CardContent>
        </Card>

        {/* Footer Links */}
        <div className="text-center mt-6 text-sm text-muted-foreground">
          <p>
            By continuing, you agree to our{' '}
            <Link href="/terms" className="text-primary hover:underline">
              Terms of Service
            </Link>{' '}
            and{' '}
            <Link href="/privacy" className="text-primary hover:underline">
              Privacy Policy
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
