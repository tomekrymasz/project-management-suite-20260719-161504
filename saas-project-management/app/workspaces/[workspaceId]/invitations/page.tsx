'use client'

import React, { useState } from 'react'
import { Mail, CheckCircle, ShieldAlert } from 'lucide-react'

export default function WorkspaceInvitationsPage({
  params,
}: {
  params: { workspaceId: string }
}) {
  const [email, setEmail] = useState('')
  const [role, setRole] = useState('MEMBER')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  async function handleInvite(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setSuccess(false)

    try {
      const res = await fetch(`/api/workspaces/${params.workspaceId}/invitations`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, role }),
      })

      if (!res.ok) {
        throw new Error('Invitation pipeline execution aborted')
      }

      setSuccess(true)
      setEmail('')
    } catch {
      alert('Error triggering execution of user invitation.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center space-x-2">
            <Mail className="w-5 h-5 text-indigo-500" />
            <span>Invite Team Operator</span>
          </h2>
          <p className="text-sm text-slate-400 mt-1">Issue encrypted validation tokens to expand workspace collaboration</p>
        </div>

        {success && (
          <div className="bg-emerald-950/50 border border-emerald-800 text-emerald-300 px-4 py-3 rounded-lg text-sm flex items-center space-x-2">
            <CheckCircle className="w-5 h-5" />
            <span>Invitation issued to target security node.</span>
          </div>
        )}

        <form onSubmit={handleInvite} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Operator Email Address</label>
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
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Security Authorization Level</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-lg text-slate-100 focus:outline-none focus:border-indigo-600 transition text-sm"
            >
              <option value="ADMIN">Workspace Admin</option>
              <option value="MEMBER">Workspace Member</option>
              <option value="GUEST">External Guest Node</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-lg transition text-sm disabled:opacity-50"
          >
            {loading ? 'Issuing Certificate...' : 'Transmit Cryptographic Invitation'}
          </button>
        </form>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between">
        <div>
          <h3 className="font-bold text-white text-lg mb-2">Authorization Standards</h3>
          <p className="text-sm text-slate-400 leading-relaxed">
            All workspace invitations transmit highly-entropy secure keys that expire exactly 48 hours after generation.
          </p>
        </div>
        <div className="flex items-center space-x-2 text-slate-500 text-xs mt-6">
          <ShieldAlert className="w-4 h-4" />
          <span>Audit telemetry captures host details of generators.</span>
        </div>
      </div>
    </div>
  )
}
