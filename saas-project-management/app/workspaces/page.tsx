import React from 'react'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { PrismaClient } from '@prisma/client'
import { getSession } from '@/lib/auth'
import { Layers, Plus, Terminal } from 'lucide-react'

export const dynamic = 'force-dynamic'

const prisma = new PrismaClient()

export default async function WorkspaceSwitcherPage() {
  const user = await getSession()
  if (!user) {
    redirect('/login')
  }

  const memberships = await prisma.workspaceMember.findMany({
    where: { userId: user.id },
    include: { workspace: true },
  })

  if (memberships.length === 0) {
    redirect('/onboarding')
  }

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col justify-center items-center p-6">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-2xl space-y-6">
        <div className="flex justify-between items-center pb-4 border-b border-slate-800">
          <div className="flex items-center space-x-2.5">
            <Layers className="w-6 h-6 text-indigo-500" />
            <h2 className="text-xl font-bold text-white">Workspace Switcher</h2>
          </div>
          <Link href="/onboarding" className="p-1.5 bg-slate-850 hover:bg-indigo-600 text-slate-400 hover:text-white rounded-lg transition">
            <Plus className="w-4 h-4" />
          </Link>
        </div>

        <div className="space-y-2">
          {memberships.map((m) => (
            <Link
              key={m.workspace.id}
              href={`/workspaces/${m.workspace.id}/projects`}
              className="block p-4 bg-slate-950 border border-slate-800 hover:border-indigo-600 rounded-lg group transition"
            >
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="font-bold text-white group-hover:text-indigo-400 transition">{m.workspace.name}</h4>
                  <p className="text-xs text-slate-500 font-mono">/workspaces/{m.workspace.slug}</p>
                </div>
                <span className="text-xs bg-slate-900 group-hover:bg-indigo-950 group-hover:text-indigo-400 border border-slate-850 px-2.5 py-1 rounded text-slate-400 uppercase tracking-widest font-bold">
                  {m.role}
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="flex justify-center items-center space-x-2 text-slate-500 text-xs">
          <Terminal className="w-3.5 h-3.5" />
          <span>Active user identity: {user.email}</span>
        </div>
      </div>
    </div>
  )
}
