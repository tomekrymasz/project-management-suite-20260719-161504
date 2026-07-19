import React from 'react'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { getSession, checkProjectPermission } from '@/lib/auth'
import { ProjectRole } from '@prisma/client'
import { 
  BarChart4, 
  KanbanSquare, 
  CalendarRange, 
  Sliders, 
  Settings2,
  FolderGit2
} from 'lucide-react'

export const dynamic = 'force-dynamic'

export default async function ProjectLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: { workspaceId: string; projectId: string }
}) {
  const user = await getSession()
  if (!user) redirect('/login')

  const authorized = await checkProjectPermission(user.id, params.projectId, [
    ProjectRole.ADMIN,
    ProjectRole.MEMBER,
    ProjectRole.VIEWER,
  ])

  if (!authorized) {
    redirect(`/workspaces/${params.workspaceId}/projects`)
  }

  const tabs = [
    { label: 'Overview', href: `/workspaces/${params.workspaceId}/projects/${params.projectId}/overview`, icon: BarChart4 },
    { label: 'Kanban Board', href: `/workspaces/${params.workspaceId}/projects/${params.projectId}/kanban`, icon: KanbanSquare },
    { label: 'Gantt Roadmap', href: `/workspaces/${params.workspaceId}/projects/${params.projectId}/gantt`, icon: CalendarRange },
    { label: 'Workflow Rules', href: `/workspaces/${params.workspaceId}/projects/${params.projectId}/automations`, icon: Sliders },
  ]

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-slate-900 border border-slate-800 rounded-2xl p-6 gap-4">
        <div className="flex items-center space-x-4">
          <div className="p-3 bg-indigo-950 border border-indigo-900 text-indigo-400 rounded-xl">
            <FolderGit2 className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-2xl font-black text-white">Project Suite</h1>
            <p className="text-xs text-slate-400 mt-0.5">Control hub for active team roadmaps</p>
          </div>
        </div>
        <div className="flex bg-slate-950 p-1 border border-slate-800 rounded-xl space-x-1">
          {tabs.map((tab) => {
            const Icon = tab.icon
            return (
              <Link
                key={tab.href}
                href={tab.href}
                className="flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-slate-900 text-slate-400 hover:text-white transition"
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </Link>
            )
          })}
        </div>
      </div>
      {children}
    </div>
  )
}
