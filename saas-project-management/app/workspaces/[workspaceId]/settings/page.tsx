'use client'

import React, { useState } from 'react'
import { Settings, CheckCircle2 } from 'lucide-react'

export default function WorkspaceSettingsPage({
  params,
}: {
  params: { workspaceId: string }
}) {
  const [workspaceName, setWorkspaceName] = useState('Acme Corporation')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  async function handleUpdate(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setSuccess(false)

    try {
      const res = await fetch(`/api/workspaces/${params.workspaceId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: workspaceName }),
      })

      if (!res.ok) {
        throw new Error('Workspace patch failure')
      }

      setSuccess(true)
    } catch {
      alert('Error patch execution')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6 max-w-xl">
      <div>
        <h2 className="text-xl font-bold text-white flex items-center space-x-2">
          <Settings className="w-5 h-5 text-indigo-500" />
          <span>Workspace Environment Config</span>
        </h2>
        <p className="text-sm text-slate-400 mt-1">Configure structural metadata elements representing this workspace context.</p>
      </div>

      {success && (
        <div className="bg-emerald-950/50 border border-emerald-800 text-emerald-300 px-4 py-3 rounded-lg text-sm flex items-center space-x-2">
          <CheckCircle2 className="w-5 h-5" />
          <span>Workspace configurations committed successfully.</span>
        </div>
      )}

      <form onSubmit={handleUpdate} className="space-y-4">
        <div>
          <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Workspace Identifier Name</label>
          <input
            type="text"
            required
            value={workspaceName}
            onChange={(e) => setWorkspaceName(e.target.value)}
            className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-lg text-slate-100 focus:outline-none focus:border-indigo-600 transition text-sm"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-lg transition text-sm disabled:opacity-50"
        >
          {loading ? 'Patching Metadata...' : 'Commit Settings Config'}
        </button>
      </form>
    </div>
  )
}
