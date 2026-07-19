'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { 
  LayoutDashboard, 
  FolderGit2, 
  Calendar, 
  Clock, 
  Users, 
  Mail, 
  Terminal, 
  Sliders, 
  FileSpreadsheet, 
  User, 
  Settings, 
  CreditCard, 
  ShieldAlert,
  LogOut,
  Layers
} from 'lucide-react'

export function Sidebar({ workspaceId }: { workspaceId: string }) {
  const pathname = usePathname()
  const router = useRouter()

  const links = [
    { label: 'Workspace Switcher', href: '/workspaces', icon: Layers },
    { label: 'Project List', href: `/workspaces/${workspaceId}/projects`, icon: LayoutDashboard },
    { label: 'Calendar', href: `/workspaces/${workspaceId}/calendar`, icon: Calendar },
    { label: 'Time Tracking', href: `/workspaces/${workspaceId}/time-tracking`, icon: Clock },
    { label: 'Team Members', href: `/workspaces/${workspaceId}/members`, icon: Users },
    { label: 'Invitations', href: `/workspaces/${workspaceId}/invitations`, icon: Mail },
    { label: 'Templates', href: `/workspaces/${workspaceId}/templates`, icon: Terminal },
    { label: 'Reports & Audit', href: `/workspaces/${workspaceId}/reports`, icon: FileSpreadsheet },
    { label: 'Workspace Settings', href: `/workspaces/${workspaceId}/settings`, icon: Settings },
    { label: 'Billing', href: `/workspaces/${workspaceId}/billing`, icon: CreditCard },
  ]

  const globalLinks = [
    { label: 'My Profile', href: '/settings/profile', icon: User },
    { label: 'Admin Portal', href: '/admin', icon: ShieldAlert },
  ]

  async function handleLogout() {
    await fetch('/api/auth/logout', { method: 'POST' })
    router.push('/login')
  }

  return (
    <aside className="w-64 bg-slate-900 text-slate-100 flex flex-col border-r border-slate-800">
      <div className="p-6 border-b border-slate-800">
        <h1 className="font-bold text-lg text-white tracking-wide">Aura Suite v2026</h1>
        <p className="text-xs text-slate-400">Enterprise Engine</p>
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        <div>
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider px-3 mb-2">Workspace context</p>
          <nav className="space-y-1">
            {links.map((link) => {
              const Icon = link.icon
              const active = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center space-x-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                    active ? 'bg-indigo-600 text-white font-medium' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{link.label}</span>
                </Link>
              )
            })}
          </nav>
        </div>

        <div>
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider px-3 mb-2">Global Space</p>
          <nav className="space-y-1">
            {globalLinks.map((link) => {
              const Icon = link.icon
              const active = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center space-x-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                    active ? 'bg-indigo-600 text-white font-medium' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{link.label}</span>
                </Link>
              )
            })}
          </nav>
        </div>
      </div>
      <div className="p-4 border-t border-slate-800">
        <button
          onClick={handleLogout}
          className="flex items-center space-x-3 w-full px-3 py-2 rounded-lg text-sm text-rose-400 hover:bg-slate-800 hover:text-white transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  )
}
