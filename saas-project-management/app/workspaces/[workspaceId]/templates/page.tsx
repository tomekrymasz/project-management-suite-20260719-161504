import React from 'react'
import { PrismaClient } from '@prisma/client'
import { Terminal, ShieldCheck } from 'lucide-react'

export const dynamic = 'force-dynamic'

const prisma = new PrismaClient()

export default async function WorkspaceTemplatesPage({
  params,
}: {
  params: { workspaceId: string }
}) {
  const templates = await prisma.projectTemplate.findMany({
    where: { workspaceId: params.workspaceId },
    orderBy: { createdAt: 'desc' },
  })

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
      <div>
        <h2 className="text-xl font-bold text-white flex items-center space-x-2">
          <Terminal className="w-5 h-5 text-indigo-500" />
          <span>Workspace Blueprint Blueprints</span>
        </h2>
        <p className="text-sm text-slate-400 mt-1">Pre-configured roadmap frameworks compiled using strict JSON layout specifications</p>
      </div>

      {templates.length === 0 ? (
        <div className="p-8 bg-slate-950 border border-slate-850 rounded-xl flex items-center justify-between">
          <div className="space-y-1">
            <h4 className="font-bold text-white text-sm">System Template: Standard Agile Stream</h4>
            <p className="text-xs text-slate-400">Strictly verified system config with standard state tracking</p>
          </div>
          <span className="text-xs bg-emerald-950 text-emerald-400 border border-emerald-900 px-3 py-1 rounded font-bold flex items-center space-x-1.5">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Verified Core blueprint</span>
          </span>
        </div>
      ) : (
        <div className="space-y-3">
          {templates.map((t) => (
            <div key={t.id} className="p-4 bg-slate-950 border border-slate-850 rounded-xl flex justify-between items-center">
              <div>
                <h4 className="font-bold text-white text-sm">{t.name}</h4>
                <p className="text-xs text-slate-400 mt-1">{t.description || 'Custom corporate blueprint'}</p>
              </div>
              <span className="text-xs bg-indigo-950 text-indigo-400 font-mono font-bold px-3 py-1 rounded">
                Custom compiled
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
