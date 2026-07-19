import React from 'react'
import { PrismaClient, TaskStatus, TaskPriority } from '@prisma/client'
import { CheckCircle2, AlertOctagon, TrendingUp, Clock, AlertCircle } from 'lucide-react'

export const dynamic = 'force-dynamic'

const prisma = new PrismaClient()

export default async function ProjectOverviewPage({
  params,
}: {
  params: { projectId: string }
}) {
  const tasks = await prisma.task.findMany({
    where: { projectId: params.projectId },
    orderBy: { createdAt: 'desc' },
  })

  const backlogCount = tasks.filter(t => t.status === TaskStatus.BACKLOG).length
  const todoCount = tasks.filter(t => t.status === TaskStatus.TODO).length
  const inProgressCount = tasks.filter(t => t.status === TaskStatus.IN_PROGRESS).length
  const inReviewCount = tasks.filter(t => t.status === TaskStatus.IN_REVIEW).length
  const doneCount = tasks.filter(t => t.status === TaskStatus.DONE).length

  const completionRate = tasks.length > 0 ? Math.round((doneCount / tasks.length) * 100) : 0

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <div className="flex justify-between items-center mb-4">
            <h4 className="text-sm font-semibold text-slate-400">Completion Rate</h4>
            <TrendingUp className="w-5 h-5 text-indigo-500" />
          </div>
          <p className="text-3xl font-black text-white">{completionRate}%</p>
          <p className="text-xs text-slate-500 mt-1">{doneCount} of {tasks.length} tasks resolved</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <div className="flex justify-between items-center mb-4">
            <h4 className="text-sm font-semibold text-slate-400">Under Review</h4>
            <Clock className="w-5 h-5 text-amber-500" />
          </div>
          <p className="text-3xl font-black text-white">{inReviewCount}</p>
          <p className="text-xs text-slate-500 mt-1">Pending validation stages</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <div className="flex justify-between items-center mb-4">
            <h4 className="text-sm font-semibold text-slate-400">In Progress</h4>
            <AlertCircle className="w-5 h-5 text-blue-500" />
          </div>
          <p className="text-3xl font-black text-white">{inProgressCount}</p>
          <p className="text-xs text-slate-500 mt-1">Actively assigned tasks</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <div className="flex justify-between items-center mb-4">
            <h4 className="text-sm font-semibold text-slate-400">Total Backlog</h4>
            <AlertOctagon className="w-5 h-5 text-slate-500" />
          </div>
          <p className="text-3xl font-black text-white">{backlogCount}</p>
          <p className="text-xs text-slate-500 mt-1">Non-prioritized roadmap items</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-xl p-6">
          <h3 className="font-bold text-white text-lg mb-4">Recent Task Operations</h3>
          {tasks.length === 0 ? (
            <p className="text-sm text-slate-500">No telemetry logged in this project branch.</p>
          ) : (
            <div className="space-y-4">
              {tasks.slice(0, 5).map((t) => (
                <div key={t.id} className="flex justify-between items-center p-3.5 bg-slate-950 border border-slate-850 rounded-lg">
                  <div>
                    <h5 className="font-bold text-white text-sm">{t.title}</h5>
                    <p className="text-xs text-slate-500 mt-1">Priority: {t.priority} • Status: {t.status}</p>
                  </div>
                  <span className={`text-xs font-mono font-bold px-2.5 py-1 rounded ${
                    t.status === TaskStatus.DONE ? 'bg-emerald-950/80 text-emerald-400' : 'bg-indigo-950/80 text-indigo-400'
                  }`}>
                    {t.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-white text-lg mb-4">Resource Allocation</h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-xs text-slate-400 font-semibold">
                  <span>Backlog</span>
                  <span>{backlogCount} tasks</span>
                </div>
                <div className="h-2 bg-slate-950 rounded-full overflow-hidden">
                  <div className="h-full bg-slate-700" style={{ width: `${tasks.length ? (backlogCount / tasks.length) * 100 : 0}%` }} />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-xs text-slate-400 font-semibold">
                  <span>To Do</span>
                  <span>{todoCount} tasks</span>
                </div>
                <div className="h-2 bg-slate-950 rounded-full overflow-hidden">
                  <div className="h-full bg-indigo-500" style={{ width: `${tasks.length ? (todoCount / tasks.length) * 100 : 0}%` }} />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-xs text-slate-400 font-semibold">
                  <span>In Progress</span>
                  <span>{inProgressCount} tasks</span>
                </div>
                <div className="h-2 bg-slate-950 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500" style={{ width: `${tasks.length ? (inProgressCount / tasks.length) * 100 : 0}%` }} />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-xs text-slate-400 font-semibold">
                  <span>In Review</span>
                  <span>{inReviewCount} tasks</span>
                </div>
                <div className="h-2 bg-slate-950 rounded-full overflow-hidden">
                  <div className="h-full bg-amber-500" style={{ width: `${tasks.length ? (inReviewCount / tasks.length) * 100 : 0}%` }} />
                </div>
              </div>
            </div>
          </div>
          <div className="pt-6 border-t border-slate-800 mt-6 text-center text-xs text-slate-500">
            Telemetry metrics refresh on system actions.
          </div>
        </div>
      </div>
    </div>
  )
}
