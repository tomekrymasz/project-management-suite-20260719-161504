'use client'

import React, { useState } from 'react'
import { Sliders, CheckCircle2, SlidersHorizontal } from 'lucide-react'

export default function AutomationRulesPage({
  params,
}: {
  params: { workspaceId: string; projectId: string }
}) {
  const [ruleName, setRuleName] = useState('')
  const [trigger, setTrigger] = useState('TASK_COMPLETED')
  const [actionType, setActionType] = useState('NOTIFY_OWNER')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  async function handleCreateRule(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setSuccess(false)

    try {
      const res = await fetch(`/api/projects/${params.projectId}/automations`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: ruleName, trigger, actionType, payload: '{}' }),
      })

      if (!res.ok) {
        throw new Error('Automation serialization failure')
      }

      setSuccess(true)
      setRuleName('')
    } catch {
      alert('Error triggering orchestration on the automation rules compiler.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center space-x-2">
            <SlidersHorizontal className="w-5 h-5 text-indigo-500" />
            <span>Workflow Automations Compiler</span>
          </h2>
          <p className="text-sm text-slate-400 mt-1">Configure action trigger handlers to optimize standard operations</p>
        </div>

        {success && (
          <div className="bg-emerald-950/50 border border-emerald-800 text-emerald-300 px-4 py-3 rounded-lg text-sm flex items-center space-x-2">
            <CheckCircle2 className="w-5 h-5" />
            <span>Automation compiled and operationalized successfully.</span>
          </div>
        )}

        <form onSubmit={handleCreateRule} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Automation Name</label>
            <input
              type="text"
              required
              value={ruleName}
              onChange={(e) => setRuleName(e.target.value)}
              placeholder="e.g., Notify team on high priority backlog updates"
              className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-lg text-slate-100 placeholder-slate-600 focus:outline-none focus:border-indigo-600 transition text-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Target Event Trigger</label>
              <select
                value={trigger}
                onChange={(e) => setTrigger(e.target.value)}
                className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-lg text-slate-100 focus:outline-none focus:border-indigo-600 transition text-sm"
              >
                <option value="TASK_CREATED">On Task Generation</option>
                <option value="TASK_COMPLETED">On Task Resolution</option>
                <option value="PRIORITY_UPGRADED">On Priority Escalated</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Action Handler</label>
              <select
                value={actionType}
                onChange={(e) => setActionType(e.target.value)}
                className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-lg text-slate-100 focus:outline-none focus:border-indigo-600 transition text-sm"
              >
                <option value="NOTIFY_OWNER">Notify Workspace Owner</option>
                <option value="LOG_AUDIT">Commit Specific Audit Log Entry</option>
                <option value="TRIGGER_WEBHOOK">Orchestrate Secured Outgoing Webhook</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-lg transition text-sm disabled:opacity-50"
          >
            {loading ? 'Initializing Automation Pipeline...' : 'Deploy Rule Stream'}
          </button>
        </form>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between">
        <div>
          <h3 className="font-bold text-white text-lg mb-2">Rules Engine Security Layer</h3>
          <p className="text-sm text-slate-400 leading-relaxed">
            Automations execute isolated within dedicated container namespaces. External integrations require secure outbound target declarations (SSRF validation limits applied).
          </p>
        </div>
        <div className="text-[10px] text-slate-600 font-mono">
          Engine validation: sandbox compilation active.
        </div>
      </div>
    </div>
  )
}
