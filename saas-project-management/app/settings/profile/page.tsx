import React from 'react'
import { redirect } from 'next/navigation'
import { getSession } from '@/lib/auth'
import { User, ShieldAlert, Key } from 'lucide-react'

export const dynamic = 'force-dynamic'

export default async function ProfileSettingsPage() {
  const user = await getSession()
  if (!user) {
    redirect('/login')
  }

  return (
    <div className="flex h-screen bg-slate-950 overflow-hidden">
      <div className="flex-1 overflow-y-auto p-12">
        <div className="max-w-xl mx-auto bg-slate-900 border border-slate-800 rounded-2xl p-8 space-y-6">
          <div className="flex items-center space-x-3.5 border-b border-slate-800 pb-5">
            <div className="p-3 bg-indigo-950 border border-indigo-900 text-indigo-400 rounded-xl">
              <User className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Identity Credentials</h2>
              <p className="text-xs text-slate-400 mt-0.5">Manage authenticated user settings and security details.</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Identity Name</label>
              <div className="p-3 bg-slate-950 border border-slate-850 rounded-lg text-sm text-white font-semibold">
                {user.name}
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Identity Email Address</label>
              <div className="p-3 bg-slate-950 border border-slate-850 rounded-lg text-sm text-white font-semibold">
                {user.email}
              </div>
            </div>
            <div className="pt-4 border-t border-slate-800 flex items-center space-x-2 text-xs text-amber-500">
              <Key className="w-4 h-4" />
              <span>Multi-Factor Authentication (MFA) placeholder configured.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
