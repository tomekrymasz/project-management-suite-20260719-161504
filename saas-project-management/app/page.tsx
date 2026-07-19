import React from 'react'
import Link from 'next/link'
import { Shield, Sparkles, Layers, Activity } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-950 flex flex-col justify-between text-slate-200">
      <header className="max-w-7xl mx-auto w-full px-6 py-6 flex justify-between items-center border-b border-slate-900">
        <div className="flex items-center space-x-3">
          <Layers className="w-8 h-8 text-indigo-500" />
          <span className="text-xl font-bold text-white tracking-tight">Aura Suite</span>
        </div>
        <div className="space-x-4">
          <Link href="/login" className="text-sm font-semibold hover:text-white transition">Sign In</Link>
          <Link href="/signup" className="text-sm font-semibold bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg transition">Get Started</Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-20 flex-1 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <div className="inline-flex items-center space-x-2 bg-indigo-950 text-indigo-400 px-3 py-1 rounded-full text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Introducing v2026 Sandbox Standard</span>
          </div>
          <h1 className="text-5xl lg:text-6xl font-black text-white tracking-tight leading-none">
            Secure enterprise workspaces, built for high-scale teams.
          </h1>
          <p className="text-lg text-slate-400">
            A secure project management ecosystem providing Kanban streams, interactive Gantt charts, deep telemetry, and strict authorization layers.
          </p>
          <div className="flex items-center space-x-4">
            <Link href="/signup" className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3 rounded-lg font-bold transition shadow-lg shadow-indigo-600/20">
              Create Free Workspace
            </Link>
            <Link href="/login" className="border border-slate-800 hover:border-slate-700 bg-slate-900/50 hover:bg-slate-900 px-6 py-3 rounded-lg font-bold transition">
              Enterprise Portal
            </Link>
          </div>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl space-y-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl -z-10" />
          <div className="flex justify-between items-center border-b border-slate-800 pb-4">
            <h3 className="font-bold text-white text-lg flex items-center space-x-2">
              <Activity className="w-5 h-5 text-indigo-500" />
              <span>Project Dashboard</span>
            </h3>
            <span className="text-xs bg-emerald-950 text-emerald-400 px-2 py-1 rounded font-mono font-medium">Compliance: Active</span>
          </div>
          <div className="space-y-4">
            <div className="p-4 bg-slate-950 rounded-lg border border-slate-850">
              <p className="text-xs text-slate-400 font-mono">TASK-412</p>
              <h4 className="font-semibold text-white mt-1">Harden Webhook Deserializers</h4>
              <div className="flex justify-between items-center mt-3">
                <span className="text-xs bg-rose-950 text-rose-400 px-2.5 py-0.5 rounded-full font-bold">Urgent</span>
                <span className="text-xs text-slate-400">Assignee: @security-lead</span>
              </div>
            </div>
            <div className="p-4 bg-slate-950 rounded-lg border border-slate-850">
              <p className="text-xs text-slate-400 font-mono">TASK-398</p>
              <h4 className="font-semibold text-white mt-1">Audit SSO Token Claims parsing</h4>
              <div className="flex justify-between items-center mt-3">
                <span className="text-xs bg-amber-950 text-amber-400 px-2.5 py-0.5 rounded-full font-bold">High</span>
                <span className="text-xs text-slate-400">Assignee: @jane.doe</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t border-slate-900 bg-slate-950 py-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500 space-y-4 md:space-y-0">
          <p>© 2026 Aura SaaS Inc. Strict role-based control limits active.</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-white transition">Security Spec</a>
            <a href="#" className="hover:text-white transition">Terms of Use</a>
            <a href="#" className="hover:text-white transition">Export Policy</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
