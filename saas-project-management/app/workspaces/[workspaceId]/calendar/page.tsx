import React from 'react'
import { PrismaClient } from '@prisma/client'
import { Calendar, AlertCircle } from 'lucide-react'

export const dynamic = 'force-dynamic'

const prisma = new PrismaClient()

export default async function WorkspaceCalendarPage({
  params,
}: {
  params: { workspaceId: string }
}) {
  const projects = await prisma.project.findMany({
    where: { workspaceId: params.workspaceId },
  })
  const projectIds = projects.map(p => p.id)

  const tasks = await prisma.task.findMany({
    where: { 
      projectId: { in: projectIds },
      dueDate: { not: null }
    },
    orderBy: { dueDate: 'asc' },
  })

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
      <div>
        <h2 className="text-xl font-bold text-white flex items-center space-x-2">
          <Calendar className="w-5 h-5 text-indigo-500" />
          <span>Workspace Operational Calendar</span>
        </h2>
        <p className="text-sm text-slate-400 mt-1">Unified view of scheduling priorities across workspace projects</p>
      </div>

      {tasks.length === 0 ? (
        <div className="text-center py-12 bg-slate-950 rounded-xl border border-slate-850 text-slate-500 text-sm">
          No scheduled deadlines defined.
        </div>
      ) : (
        <div className="space-y-3">
          {tasks.map((task) => (
            <div key={task.id} className="flex justify-between items-center p-4 bg-slate-950 border border-slate-850 rounded-xl">
              <div className="flex items-center space-x-3.5">
                <AlertCircle className="w-4 h-4 text-indigo-400" />
                <div>
                  <h4 className="font-bold text-white text-sm">{task.title}</h4>
                  <p className="text-xs text-slate-500 mt-0.5">Priority: {task.priority}</p>
                </div>
              </div>
              <span className="text-xs bg-slate-900 border border-slate-800 text-slate-400 font-mono font-bold px-3 py-1 rounded">
                Target: {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'Unscheduled'}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
