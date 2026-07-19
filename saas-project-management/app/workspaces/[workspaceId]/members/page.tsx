import React from 'react'
import { PrismaClient } from '@prisma/client'
import { Users, UserMinus, ShieldAlert } from 'lucide-react'

export const dynamic = 'force-dynamic'

const prisma = new PrismaClient()

export default async function TeamMembersPage({
  params,
}: {
  params: { workspaceId: string }
}) {
  const members = await prisma.workspaceMember.findMany({
    where: { workspaceId: params.workspaceId },
    include: { user: true },
    orderBy: { role: 'asc' },
  })

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
      <div>
        <h2 className="text-xl font-bold text-white flex items-center space-x-2">
          <Users className="w-5 h-5 text-indigo-500" />
          <span>Active Team Members</span>
        </h2>
        <p className="text-sm text-slate-400 mt-1">Review active operator memberships inside this environment.</p>
      </div>

      <div className="space-y-3">
        {members.map((member) => (
          <div key={member.id} className="flex justify-between items-center p-4 bg-slate-950 border border-slate-850 rounded-xl">
            <div className="flex items-center space-x-3.5">
              <div className="w-9 h-9 bg-indigo-950 border border-indigo-900 text-indigo-400 rounded-full flex items-center justify-center font-bold text-sm">
                {member.user.name.charAt(0).toUpperCase()}
              </div>
              <div>
                <h4 className="font-bold text-white text-sm">{member.user.name}</h4>
                <p className="text-xs text-slate-500 font-mono mt-0.5">{member.user.email}</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <span className="text-xs bg-slate-900 border border-slate-800 text-slate-400 font-mono font-bold px-2.5 py-1 rounded">
                {member.role}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
