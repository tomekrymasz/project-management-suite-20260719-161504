import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient, WorkspaceRole, InvitationStatus } from '@prisma/client'
import { getSession, checkWorkspacePermission } from '@/lib/auth'
import crypto from 'crypto'

const prisma = new PrismaClient()

export async function POST(
  req: NextRequest,
  { params }: { params: { workspaceId: string } }
) {
  const user = await getSession()
  if (!user) {
    return NextResponse.json({ error: 'Authentication required' }, { status: 401 })
  }

  const authorized = await checkWorkspacePermission(user.id, params.workspaceId, [
    WorkspaceRole.OWNER,
    WorkspaceRole.ADMIN,
  ])

  if (!authorized) {
    return NextResponse.json({ error: 'Unauthorized to issue environment invites' }, { status: 403 })
  }

  try {
    const { email, role } = await req.json()

    if (!email) {
      return NextResponse.json({ error: 'Email parameter missing' }, { status: 400 })
    }

    const token = crypto.randomBytes(32).toString('hex')
    const expiresAt = new Date()
    expiresAt.setHours(expiresAt.getHours() + 48) // 48 hour validation window

    const invitation = await prisma.invitation.create({
      data: {
        workspaceId: params.workspaceId,
        email,
        role: role as WorkspaceRole || WorkspaceRole.MEMBER,
        token,
        expiresAt,
        inviterId: user.id,
      },
    })

    return NextResponse.json(invitation, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Database compilation failure' }, { status: 500 })
  }
}
