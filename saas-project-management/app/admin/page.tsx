import React from 'react'
import { redirect } from 'next/navigation'
import { PrismaClient, SystemRole } from '@prisma/client'
import { getSession } from '@/lib/auth'
import { ShieldAlert, Cpu, HardDrive, Database } from 'lucide-react'

export const dynamic = 'force-dynamic'

const prisma = new PrismaClient()

export default async function AdminPanelPage() {
  const user = await getSession()
  if (!user || user.role !== SystemRole.ADMIN) {
    redirect('/workspaces')
  }

  const usersCount = await prisma.user.count()
  const workspacesCount = await prisma.workspace.count()
  const projectsCount = await prisma.project.count()

  const systemMetrics = [
    { label: 'Total Security Users', count: usersCount, icon: Cpu },
    { label: 'Total Environment Workspaces', count: workspacesCount, icon: HardDrive },
    { label: 'Active Project Pipelines', count: projectsCount, icon: Database },
  ]

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-12">
      <div className="max-w-5xl mx-auto space-y-8">
        <div className="flex items-center space-x-3.5 border-b border-slate-800 pb-5">
          <ShieldAlert className="w-10 h-10 text-rose-500" />
          <div>
            <h1 className="text-3xl font-black text-white tracking-tight">System Administration Command</h1>
            <p className="text-sm text-slate-400 mt-1">Super-administrative oversight metrics for platform orchestrations.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {systemMetrics.map((met) => {
            const Icon = met.icon
            return (
              <div key={met.label} className="bg-slate-900 border border-slate-800 rounded-xl p-6">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-xs text-slate-400 font-bold uppercase">{met.label}</span>
                  <Icon className="w-5 h-5 text-indigo-500" />
                </div>
                <p className="text-4xl font-black text-white">{met.count}</p>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
