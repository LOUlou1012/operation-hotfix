'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { LockKeyhole, Mail, LogIn, Loader2, Sparkles, Fingerprint } from 'lucide-react'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const getUser = async () => {
      const { data } = await supabase.auth.getUser()
      setUser(data.user)
    }
    getUser()
  }, [])

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password
    })

    if (error) {
      alert(error.message)
      setLoading(false)
      return
    }

    router.refresh()
    router.push('/dashboard')
  }

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-6 text-slate-200 overflow-hidden">
      {/* Background Decorative Glows */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-indigo-600/10 blur-[120px] rounded-full -z-10" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-600/10 blur-[120px] rounded-full -z-10" />

      <div className="w-full max-w-md">
        {/* User Info Badge (Jika sudah login) */}
        {user && (
          <div className="mb-6 flex items-center gap-3 bg-white/[0.03] border border-white/10 p-3 rounded-2xl animate-in fade-in slide-in-from-top-4 duration-500">
            <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white shadow-lg">
              <Sparkles size={18} />
            </div>
            <div className="overflow-hidden">
              <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-bold">Active Session</p>
              <p className="text-sm font-medium text-white truncate">{user.email}</p>
            </div>
          </div>
        )}

        <div className="bg-zinc-900/40 border border-white/10 p-8 rounded-[2.5rem] backdrop-blur-2xl shadow-2xl relative">
          {/* Header */}
          <div className="mb-10 text-center">
            <div className="mx-auto h-16 w-16 bg-white/[0.03] border border-white/10 rounded-2xl flex items-center justify-center mb-4 rotate-3">
              <Fingerprint className="text-indigo-400" size={32} />
            </div>
            <h1 className="text-3xl font-black text-white tracking-tighter">Welcome Back</h1>
            <p className="text-slate-500 mt-2 text-sm italic font-medium">Please enter your credentials.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            {/* Email Input */}
            <div className="group space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 ml-1 group-focus-within:text-indigo-400 transition-colors">Email</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-indigo-400 transition-colors" size={18} />
                <input
                  required
                  type="email"
                  placeholder="name@company.com"
                  className="w-full bg-black/40 border border-white/5 rounded-2xl py-3.5 px-12 outline-none focus:border-indigo-500/50 focus:ring-4 focus:ring-indigo-500/10 transition-all text-sm"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="group space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 ml-1 group-focus-within:text-indigo-400 transition-colors">Password</label>
              <div className="relative">
                <LockKeyhole className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-indigo-400 transition-colors" size={18} />
                <input
                  required
                  type="password"
                  placeholder="••••••••"
                  className="w-full bg-black/40 border border-white/5 rounded-2xl py-3.5 px-12 outline-none focus:border-indigo-500/50 focus:ring-4 focus:ring-indigo-500/10 transition-all text-sm"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              disabled={loading}
              type="submit"
              className="w-full bg-indigo-600 text-white font-bold py-4 rounded-2xl hover:bg-indigo-500 transition-all duration-300 flex items-center justify-center gap-3 shadow-xl shadow-indigo-600/20 active:scale-[0.98] disabled:opacity-50 mt-6"
            >
              {loading ? (
                <Loader2 className="animate-spin" size={20} />
              ) : (
                <>
                  <LogIn size={20} />
                  Sign In to System
                </>
              )}
            </button>
          </form>

          {/* Footer Link */}
          <div className="mt-10 pt-6 border-t border-white/5 text-center">
            <p className="text-slate-500 text-sm">
              New operator?{' '}
              <Link href="/register" className="text-white hover:text-indigo-400 font-bold transition-colors underline underline-offset-4 decoration-indigo-500/30">
                Create Account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}