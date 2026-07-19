'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { ShieldAlert, Terminal } from 'lucide-react'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })

      if (!res.ok) {
        const payload = await res.json()
        throw new Error(payload.error || 'Invalid credentials')
      }

      router.push('/workspaces')
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-2xl space-y-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-white tracking-tight">Identity Vault</h2>
          <p className="text-sm text-slate-400 mt-2">Sign in to active collaboration workspace</p>
        </div>

        {error && (
          <div className="bg-rose-950/50 border border-rose-800 text-rose-300 px-4 py-3 rounded-lg text-sm flex items-center space-x-3">
            <ShieldAlert className="w-5 h-5 text-rose-400 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Workspace Email Address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g., operator@acme.com"
              className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-lg text-slate-100 placeholder-slate-600 focus:outline-none focus:border-indigo-600 transition text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Secure Vault Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-lg text-slate-100 placeholder-slate-600 focus:outline-none focus:border-indigo-600 transition text-sm"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-lg transition text-sm disabled:opacity-50"
          >
            {loading ? 'Initializing Auth Session...' : 'Authenticate Core Session'}
          </button>
        </form>

        <div className="border-t border-slate-800 pt-6 flex flex-col space-y-3 text-center text-xs text-slate-400">
          <div>
            Don't have an identity profile?{' '}
            <Link href="/signup" className="text-indigo-400 hover:text-indigo-300 font-bold">Register Identity</Link>
          </div>
          <div className="flex justify-center items-center space-x-1.5 text-slate-500">
            <Terminal className="w-3.5 h-3.5" />
            <span>Audit trail records standard connections.</span>
          </div>
        </div>
      </div>
    </div>
  )
}
