import React from 'react'
import { PrismaClient } from '@prisma/client'
import { Clock, Play, PlayCircle } from 'lucide-react'

export const dynamic = 'force-dynamic'

const prisma = new PrismaClient()

export default async function TimeTrackingPage({
  params,
}: {
  params: { workspaceId: string }
}) {
  const projects = await prisma.project.findMany({
    where: { workspaceId: params.workspaceId },
  })
  const projectIds = projects.map(p => p.id)

  const entries = await prisma.timeEntry.findMany({
    where: {
      task: {
        projectId: { in: projectIds }
      }
    },
    include: {
      user: true,
      task: true,
    },
    orderBy: { createdAt: 'desc' },
  })

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center space-x-2">
            <Clock className="w-5 h-5 text-indigo-500" />
            <span>Time Tracking Telemetry</span>
          </h2>
          <p className="text-sm text-slate-400 mt-1">Audit log of human-capital hours booked against tasks</p>
        </div>
      </div>

      {entries.length === 0 ? (
        <div className="text-center py-12 bg-slate-950 rounded-xl border border-slate-850 text-slate-500 text-sm">
          No work logs recorded in this workspace.
        </div>
      ) : (
        <div className="space-y-3">
          {entries.map((entry) => (
            <div key={entry.id} className="flex justify-between items-center p-4 bg-slate-950 border border-slate-850 rounded-xl">
              <div>
                <h4 className="font-bold text-white text-sm">{entry.task.title}</h4>
                <p className="text-xs text-slate-500 mt-1">Logged by: {entry.user.name} ({entry.user.email})</p>
              </div>
              <div className="text-right">
                <span className="text-sm bg-indigo-950 text-indigo-400 font-mono font-bold px-3 py-1 rounded">
                  {entry.durationMinutes} Minutes
                </span>
                <p className="text-[10px] text-slate-600 font-mono mt-1">{new Date(entry.createdAt).toLocaleDateString()}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
