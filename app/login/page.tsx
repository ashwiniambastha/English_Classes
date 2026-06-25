'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Eye, EyeOff, Lock, User, AlertCircle, ShieldAlert } from 'lucide-react'

// Demo credentials. Replace with real backend auth before production.
const DEMO_CREDENTIALS = { username: 'demo.student', password: 'Demo@1234' }

export default function LoginPage() {
  const router = useRouter()
  const [form, setForm] = useState({ username: '', password: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    setError('')
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.username.trim() || !form.password.trim()) {
      setError('Please enter your username and password.')
      return
    }
    setLoading(true)
    // Simulate network delay
    await new Promise((r) => setTimeout(r, 800))
    setLoading(false)
    if (
      form.username.trim() === DEMO_CREDENTIALS.username &&
      form.password === DEMO_CREDENTIALS.password
    ) {
      // In production: set a secure HttpOnly session cookie via API route.
      sessionStorage.setItem('dsec_demo_auth', 'true')
      router.push('/dashboard')
    } else {
      setError('Incorrect username or password. Use demo credentials below.')
    }
  }

  return (
    <div className="subpage-section relative flex min-h-[calc(100vh-200px)] items-center justify-center overflow-hidden px-4 py-16" style={{ backgroundColor: '#F5F3EE' }}>
      <div className="absolute left-[-8rem] top-10 size-80 rounded-full bg-[#0B1F4B]/12 blur-3xl" aria-hidden="true" />
      <div className="absolute bottom-[-9rem] right-[-7rem] size-96 rounded-full bg-[#C9A84C]/18 blur-3xl" aria-hidden="true" />
      <div className="soft-reveal relative z-10 w-full max-w-md">
        {/* Demo notice */}
        <div
          className="flex items-start gap-3 p-4 rounded-xl border mb-6 text-sm"
          style={{ backgroundColor: 'rgba(201,168,76,0.08)', borderColor: 'rgba(201,168,76,0.3)', color: '#0B1F4B' }}
          role="note"
          aria-label="Demo mode notice"
        >
          <ShieldAlert size={18} className="shrink-0 mt-0.5" style={{ color: '#C9A84C' }} aria-hidden="true" />
          <div>
            <p className="font-semibold mb-1">Demo Mode</p>
            <p className="text-xs text-muted-foreground leading-relaxed">
              This is a demonstration login. Real authentication with a secure backend, password hashing, session management and CSRF protection must be added before production.
            </p>
            <p className="text-xs mt-1.5 font-mono" style={{ color: '#2D7A4F' }}>
              Username: demo.student &nbsp;|&nbsp; Password: Demo@1234
            </p>
          </div>
        </div>

        {/* Card */}
        <div className="glass-panel overflow-hidden rounded-2xl border border-border shadow-[0_22px_70px_rgba(11,31,75,0.14)]">
          {/* Header */}
          <div className="px-8 py-6 border-b border-border text-center" style={{ background: 'linear-gradient(135deg, #0B1F4B 0%, #1a3a7a 100%)' }}>
            <div
              className="inline-flex items-center justify-center size-14 rounded-xl font-heading font-bold text-xl mb-3"
              style={{ backgroundColor: '#C9A84C', color: '#0B1F4B' }}
            >
              DS
            </div>
            <h1 className="text-white font-heading font-bold text-xl">Student Login</h1>
            <p className="text-white/60 text-sm mt-1">Deepak Sinha English Classes</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="px-8 py-7 flex flex-col gap-5" noValidate aria-label="Student login form">
            {/* Username */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="username" className="text-sm font-medium" style={{ color: '#0B1F4B' }}>
                Username or Student ID
              </label>
              <div className="relative">
                <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
                <input
                  id="username"
                  name="username"
                  type="text"
                  value={form.username}
                  onChange={handleChange}
                  autoComplete="username"
                  aria-required="true"
                  placeholder="Enter your username"
                  className="w-full pl-10 pr-4 py-2.5 text-sm rounded-lg border outline-none transition-colors focus:ring-2 focus:ring-navy/30"
                  style={{
                    borderColor: 'var(--border)',
                    backgroundColor: 'var(--background)',
                    color: 'var(--foreground)',
                  }}
                />
              </div>
            </div>

            {/* Password */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="text-sm font-medium" style={{ color: '#0B1F4B' }}>
                  Password
                </label>
                <button
                  type="button"
                  className="text-xs underline underline-offset-2 text-muted-foreground hover:text-foreground transition-colors"
                  onClick={() => alert('Password reset will be available once the real backend is integrated. Please contact the institute directly.')}
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  value={form.password}
                  onChange={handleChange}
                  autoComplete="current-password"
                  aria-required="true"
                  placeholder="Enter your password"
                  className="w-full pl-10 pr-11 py-2.5 text-sm rounded-lg border outline-none transition-colors focus:ring-2 focus:ring-navy/30"
                  style={{
                    borderColor: 'var(--border)',
                    backgroundColor: 'var(--background)',
                    color: 'var(--foreground)',
                  }}
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  onClick={() => setShowPassword((p) => !p)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div
                className="flex items-center gap-2 text-sm px-3.5 py-2.5 rounded-lg"
                style={{ backgroundColor: 'rgba(220,38,38,0.07)', color: '#dc2626' }}
                role="alert"
              >
                <AlertCircle size={15} aria-hidden="true" />
                {error}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="flex items-center justify-center gap-2 py-3 text-sm font-semibold rounded-lg transition-all hover:brightness-110 disabled:opacity-60 disabled:cursor-not-allowed"
              style={{ backgroundColor: '#0B1F4B', color: '#ffffff' }}
            >
              {loading ? (
                <>
                  <span className="size-4 border-2 border-white/30 border-t-white rounded-full animate-spin" aria-hidden="true" />
                  Signing in...
                </>
              ) : (
                'Sign In'
              )}
            </button>

            <p className="text-xs text-center text-muted-foreground">
              Not enrolled yet?{' '}
              <Link href="/admissions" className="font-medium underline underline-offset-2" style={{ color: '#0B1F4B' }}>
                Book a free demo class
              </Link>
            </p>
          </form>
        </div>

        <p className="mt-6 text-center text-xs text-muted-foreground px-4">
          Having trouble logging in? Contact the institute at{' '}
          <a href="tel:9654026602" className="font-medium underline underline-offset-1" style={{ color: '#0B1F4B' }}>
            9654026602
          </a>
        </p>
      </div>
    </div>
  )
}
