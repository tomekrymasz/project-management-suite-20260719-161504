import React from 'react'
import { PrismaClient } from '@prisma/client'
import { Calendar, Layers } from 'lucide-react'

export const dynamic = 'force-dynamic'

const prisma = new PrismaClient()

export default async function GanttRoadmapPage({
  params,
}: {
  params: { projectId: string }
}) {
  const tasks = await prisma.task.findMany({
    where: { 
      projectId: params.projectId,
      startDate: { not: null },
      dueDate: { not: null }
    },
    orderBy: { startDate: 'asc' },
  })

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
      <div>
        <h2 className="text-xl font-bold text-white flex items-center space-x-2">
          <Calendar className="w-5 h-5 text-indigo-500" />
          <span>Roadmap Gantt Timeline</span>
        </h2>
        <p className="text-sm text-slate-400 mt-1">Interactive task horizon charting start and target deadlines</p>
      </div>

      {tasks.length === 0 ? (
        <div className="text-center py-16 bg-slate-950 rounded-xl border border-slate-850">
          <Layers className="w-10 h-10 mx-auto text-slate-700 mb-3 animate-bounce" />
          <p className="text-slate-400 text-sm">No tasks with configured start and target dates in this stream.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {tasks.map((t) => {
            const start = t.startDate ? new Date(t.startDate) : new Date()
            const end = t.dueDate ? new Date(t.dueDate) : new Date()
            const totalDays = Math.max(1, Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)))

            return (
              <div key={t.id} className="grid grid-cols-4 gap-4 items-center bg-slate-950 p-4 border border-slate-850 rounded-xl">
                <div className="col-span-1">
                  <h4 className="font-bold text-white text-sm tracking-tight truncate">{t.title}</h4>
                  <p className="text-xs text-slate-500 mt-0.5">{totalDays} working days allocated</p>
                </div>
                <div className="col-span-3 h-8 bg-slate-900 rounded-lg relative overflow-hidden flex items-center px-4">
                  <div 
                    className="h-4 bg-indigo-600 rounded-full" 
                    style={{ width: `${Math.min(100, Math.max(10, totalDays * 2.5))}%` }} 
                  />
                  <span className="absolute right-4 text-[10px] text-slate-500 font-mono font-bold uppercase">
                    {start.toLocaleDateString()} - {end.toLocaleDateString()}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
