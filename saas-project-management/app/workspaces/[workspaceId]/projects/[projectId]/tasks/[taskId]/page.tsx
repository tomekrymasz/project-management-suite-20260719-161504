import React from 'react'
import Link from 'next/link'
import { PrismaClient } from '@prisma/client'
import { redirect } from 'next/navigation'
import { ArrowLeft, Clock, Calendar, CheckSquare, Edit3 } from 'lucide-react'

export const dynamic = 'force-dynamic'

const prisma = new PrismaClient()

export default async function TaskDetailPage({
  params,
}: {
  params: { workspaceId: string; projectId: string; taskId: string }
}) {
  const task = await prisma.task.findUnique({
    where: { id: params.taskId },
    include: { assignee: true, creator: true, timeEntries: true },
  })

  if (!task) {
    redirect(`/workspaces/${params.workspaceId}/projects/${params.projectId}/kanban`)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <Link
          href={`/workspaces/${params.workspaceId}/projects/${params.projectId}/kanban`}
          className="p-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-white rounded-lg transition"
        >
          <ArrowLeft className="w-4 h-4" />
        </Link>
        <div>
          <p className="text-xs text-indigo-500 font-mono font-bold uppercase">Task ID Detail View</p>
          <h2 className="text-2xl font-black text-white">{task.title}</h2>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
            <h3 className="font-bold text-white text-lg mb-4">Functional Description</h3>
            <div className="p-4 bg-slate-950 border border-slate-850 rounded-lg text-sm text-slate-300 leading-relaxed min-h-[100px]">
              {task.description || 'No descriptive context provided.'}
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
            <h3 className="font-bold text-white text-lg mb-4">Logged Time Telemetry</h3>
            {task.timeEntries.length === 0 ? (
              <p className="text-sm text-slate-500">No work session durations captured for this task branch.</p>
            ) : (
              <div className="space-y-3">
                {task.timeEntries.map((entry) => (
                  <div key={entry.id} className="flex justify-between items-center p-3 bg-slate-950 border border-slate-850 rounded-lg">
                    <div className="flex items-center space-x-3 text-slate-300">
                      <Clock className="w-4 h-4 text-slate-500" />
                      <span className="text-sm">{entry.description || 'General engineering update'}</span>
                    </div>
                    <span className="text-xs bg-indigo-950 text-indigo-400 font-mono px-2.5 py-0.5 rounded font-bold">
                      {entry.durationMinutes} min
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4">
            <h4 className="font-bold text-white text-md border-b border-slate-800 pb-2">Properties</h4>
            <div className="space-y-3">
              <div>
                <p className="text-xs text-slate-500">Assigned Expert</p>
                <p className="text-sm text-white font-bold mt-1">{task.assignee?.name || 'Unassigned'}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Task Priority Status</p>
                <span className="inline-block text-xs bg-rose-950 text-rose-400 border border-rose-900 px-2.5 py-0.5 rounded font-bold mt-1">
                  {task.priority}
                </span>
              </div>
              <div>
                <p className="text-xs text-slate-500">Workflow Node State</p>
                <span className="inline-block text-xs bg-indigo-950 text-indigo-400 border border-indigo-900 px-2.5 py-0.5 rounded font-bold mt-1">
                  {task.status}
                </span>
              </div>
              <div>
                <p className="text-xs text-slate-500">Task Estimated Workload</p>
                <p className="text-sm text-white font-bold mt-1">{task.estimatedHours ? `${task.estimatedHours} Hours` : 'Unassigned'}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
