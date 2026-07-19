import React from 'react'
import Link from 'next/link'
import { PrismaClient, TaskStatus, TaskPriority } from '@prisma/client'
import { Plus, ArrowRight, Eye } from 'lucide-react'

export const dynamic = 'force-dynamic'

const prisma = new PrismaClient()

export default async function KanbanBoardPage({
  params,
}: {
  params: { workspaceId: string; projectId: string }
}) {
  const tasks = await prisma.task.findMany({
    where: { projectId: params.projectId },
    orderBy: { position: 'asc' },
  })

  const columns: { label: string; status: TaskStatus; border: string; bg: string }[] = [
    { label: 'Backlog', status: TaskStatus.BACKLOG, border: 'border-slate-800', bg: 'bg-slate-900/60' },
    { label: 'To Do', status: TaskStatus.TODO, border: 'border-blue-900', bg: 'bg-slate-900/60' },
    { label: 'In Progress', status: TaskStatus.IN_PROGRESS, border: 'border-indigo-900', bg: 'bg-indigo-950/20' },
    { label: 'In Review', status: TaskStatus.IN_REVIEW, border: 'border-amber-900', bg: 'bg-slate-900/60' },
    { label: 'Done', status: TaskStatus.DONE, border: 'border-emerald-900', bg: 'bg-emerald-950/10' },
  ]

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center pb-4 border-b border-slate-900">
        <div>
          <h2 className="text-2xl font-black text-white">Kanban Stream</h2>
          <p className="text-sm text-slate-400">Track and dispatch task states.</p>
        </div>
        <Link
          href={`/workspaces/${params.workspaceId}/projects/${params.projectId}/tasks/new`}
          className="flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg text-sm font-semibold transition"
        >
          <Plus className="w-4 h-4" />
          <span>Add Task</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-start">
        {columns.map((col) => {
          const colTasks = tasks.filter((t) => t.status === col.status)
          return (
            <div key={col.status} className={`p-4 rounded-2xl border ${col.border} ${col.bg} min-h-[500px] flex flex-col`}>
              <div className="flex justify-between items-center mb-4 pb-2 border-b border-slate-800">
                <span className="font-bold text-white text-sm tracking-tight">{col.label}</span>
                <span className="text-xs bg-slate-950 text-slate-400 border border-slate-850 px-2 py-0.5 rounded-full font-bold">
                  {colTasks.length}
                </span>
              </div>

              <div className="space-y-3 flex-1 overflow-y-auto">
                {colTasks.map((t) => (
                  <div key={t.id} className="bg-slate-950 border border-slate-850 rounded-xl p-4 hover:border-slate-700 transition space-y-3 group">
                    <div className="flex justify-between items-start">
                      <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded ${
                        t.priority === TaskPriority.URGENT ? 'bg-rose-950/80 text-rose-400 border border-rose-900' : 'bg-slate-900 text-slate-400'
                      }`}>
                        {t.priority}
                      </span>
                      <Link
                        href={`/workspaces/${params.workspaceId}/projects/${params.projectId}/tasks/${t.id}`}
                        className="opacity-0 group-hover:opacity-100 p-1 bg-slate-900 hover:bg-indigo-600 hover:text-white rounded text-slate-400 transition"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                    <h5 className="font-bold text-white text-sm tracking-tight leading-snug">{t.title}</h5>
                    <p className="text-xs text-slate-400 line-clamp-2">{t.description || 'No description logged.'}</p>
                    {t.dueDate && (
                      <div className="flex items-center text-[10px] text-slate-500 font-mono pt-2 border-t border-slate-900">
                        <span>Due: {new Date(t.dueDate).toLocaleDateString()}</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
