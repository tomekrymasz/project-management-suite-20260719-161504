'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Compass, Ship, Network } from 'lucide-react'

export default function OnboardingPage() {
  const [workspaceName, setWorkspaceName] = useState('')
  const [slug, setSlug] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  function handleNameChange(val: string) {
    setWorkspaceName(val)
    setSlug(val.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''))
  }

  async function handleProvision(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await fetch('/api/workspaces', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: workspaceName, slug }),
      })
      if (!res.ok) {
        throw new Error('Workspace initialization failure')
      }
      const data = await res.json()
      router.push(`/workspaces/${data.id}/projects`)
    } catch {
      alert('Error: This workspace handle could be taken or contains invalid syntax rules.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-xl bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-2xl space-y-8">
        <div className="flex items-center space-x-3 text-indigo-400">
          <Compass className="w-8 h-8" />
          <h2 className="text-2xl font-black text-white tracking-tight">Onboarding Engine</h2>
        </div>

        <div className="grid grid-cols-3 gap-4 text-center">
          <div className="p-3 bg-slate-950 border border-slate-800/80 rounded-lg">
            <Ship className="w-5 h-5 mx-auto text-indigo-500 mb-1" />
            <p className="text-xs font-bold text-white">1. Provision</p>
          </div>
          <div className="p-3 bg-slate-950 border border-slate-800/80 rounded-lg opacity-50">
            <Network className="w-5 h-5 mx-auto text-indigo-500 mb-1" />
            <p className="text-xs font-bold text-slate-400">2. Assemble</p>
          </div>
          <div className="p-3 bg-slate-950 border border-slate-800/80 rounded-lg opacity-50">
            <Compass className="w-5 h-5 mx-auto text-indigo-500 mb-1" />
            <p className="text-xs font-bold text-slate-400">3. Map Projects</p>
          </div>
        </div>

        <form onSubmit={handleProvision} className="space-y-6">
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Workspace Name</label>
            <input
              type="text"
              required
              value={workspaceName}
              onChange={(e) => handleNameChange(e.target.value)}
              placeholder="Acme Corporation Dev"
              className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-lg text-slate-100 placeholder-slate-600 focus:outline-none focus:border-indigo-600 transition text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Workspace URL slug identifier</label>
            <div className="flex rounded-lg shadow-sm">
              <span className="inline-flex items-center px-4 rounded-l-lg border border-r-0 border-slate-800 bg-slate-950 text-slate-500 text-sm">
                aura.dev/
              </span>
              <input
                type="text"
                required
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="acme-corp"
                className="flex-1 px-4 py-3 bg-slate-950 border border-slate-800 rounded-r-lg text-slate-100 placeholder-slate-600 focus:outline-none focus:border-indigo-600 transition text-sm"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-lg transition text-sm disabled:opacity-50"
          >
            {loading ? 'Provisioning Infrastructure...' : 'Launch Secured Cloud Space'}
          </button>
        </form>
      </div>
    </div>
  )
}
