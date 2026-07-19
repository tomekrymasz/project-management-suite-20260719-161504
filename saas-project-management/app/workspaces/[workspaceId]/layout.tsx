import React from 'react'
import { redirect } from 'next/navigation'
import { getSession, checkWorkspacePermission } from '@/lib/auth'
import { Sidebar } from '@/components/navigation'
import { WorkspaceRole } from '@prisma/client'

export const dynamic = 'force-dynamic'

export default async function WorkspaceLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: { workspaceId: string }
}) {
  const user = await getSession()
  if (!user) {
    redirect('/login')
  }

  const authorized = await checkWorkspacePermission(user.id, params.workspaceId, [
    WorkspaceRole.OWNER,
    WorkspaceRole.ADMIN,
    WorkspaceRole.MEMBER,
    WorkspaceRole.GUEST,
  ])

  if (!authorized) {
    redirect('/workspaces')
  }

  return (
    <div className="flex h-screen bg-slate-950 overflow-hidden">
      <Sidebar workspaceId={params.workspaceId} />
      <main className="flex-1 overflow-y-auto bg-slate-950 p-8">
        <div className="max-w-7xl mx-auto space-y-6">
          {children}
        </div>
      </main>
    </div>
  )
}
