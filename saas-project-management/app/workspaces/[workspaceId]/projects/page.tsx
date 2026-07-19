import React from 'react'
import Link from 'next/link'
import { PrismaClient, ProjectStatus } from '@prisma/client'
import { FolderGit2, Plus, Calendar, Settings } from 'lucide-react'
import { getSession } from '@/lib/auth'
import { redirect } from 'next/navigation'

export const dynamic = 'force-dynamic'

const prisma = new PrismaClient()

export default async function ProjectListPage({
  params,
}: {
  params: { workspaceId: string }
}) {
  const user = await getSession()
  if (!user) redirect('/login')

  const projects = await prisma.project.findMany({
    where: { workspaceId: params.workspaceId },
    include: {
      members: {
        include: { user: true },
      },
    },
    orderBy: { createdAt: 'desc' },
  })

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center border-b border-slate-900 pb-5">
        <div>
          <h2 className="text-3xl font-black text-white tracking-tight">Workspace Projects</h2>
          <p className="text-sm text-slate-400 mt-1">Select or initialize project pipelines inside this environment.</p>
        </div>
        <Link
          href={`/workspaces/${params.workspaceId}/projects/new`}
          className="flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg text-sm font-bold transition"
        >
          <Plus className="w-4 h-4" />
          <span>New Project</span>
        </Link>
      </div>

      {projects.length === 0 ? (
        <div className="text-center py-20 bg-slate-900 border border-slate-850 rounded-2xl">
          <FolderGit2 className="w-12 h-12 mx-auto text-slate-700 mb-4 animate-pulse" />
          <h3 className="font-bold text-white text-lg">No active project pipelines found</h3>
          <p className="text-slate-500 text-sm max-w-sm mx-auto mt-1">Get started by provisioning your initial team workspace project roadmap.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p) => (
            <div key={p.id} className="bg-slate-900 border border-slate-800 rounded-xl p-6 hover:border-slate-700 transition flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div className="p-2 bg-slate-950 border border-slate-800 text-indigo-500 rounded-lg">
                    <FolderGit2 className="w-6 h-6" />
                  </div>
                  <span className={`text-xs px-2.5 py-1 rounded-full font-bold uppercase ${
                    p.status === ProjectStatus.ACTIVE ? 'bg-indigo-950 text-indigo-400' : 'bg-slate-950 text-slate-500'
                  }`}>
                    {p.status}
                  </span>
                </div>
                <h3 className="font-bold text-white text-lg hover:text-indigo-400 transition">
                  <Link href={`/workspaces/${params.workspaceId}/projects/${p.id}/overview`}>{p.name}</Link>
                </h3>
                <p className="text-sm text-slate-400 mt-2 line-clamp-2">{p.description || 'No description assigned.'}</p>
              </div>

              <div className="border-t border-slate-800 mt-6 pt-4 flex justify-between items-center text-xs text-slate-500">
                <div className="flex items-center space-x-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{new Date(p.createdAt).toLocaleDateString()}</span>
                </div>
                <div className="flex -space-x-2">
                  {p.members.slice(0, 3).map((m) => (
                    <div
                      key={m.id}
                      className="w-6 h-6 rounded-full bg-indigo-950 border border-slate-900 text-indigo-400 flex items-center justify-center font-bold text-[10px]"
                      title={m.user.name}
                    >
                      {m.user.name.charAt(0).toUpperCase()}
                    </div>
                  ))}
                  {p.members.length > 3 && (
                    <div className="w-6 h-6 rounded-full bg-slate-950 border border-slate-900 text-slate-400 flex items-center justify-center font-bold text-[10px]">
                      +{p.members.length - 3}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
