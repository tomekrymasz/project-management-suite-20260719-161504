import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient, ProjectRole } from '@prisma/client'
import { getSession, checkProjectPermission } from '@/lib/auth'

const prisma = new PrismaClient()

export async function POST(
  req: NextRequest,
  { params }: { params: { projectId: string } }
) {
  const user = await getSession()
  if (!user) {
    return NextResponse.json({ error: 'Authentication required' }, { status: 401 })
  }

  const authorized = await checkProjectPermission(user.id, params.projectId, [
    ProjectRole.ADMIN,
  ])

  if (!authorized) {
    return NextResponse.json({ error: 'Requires admin project-level permissions' }, { status: 403 })
  }

  try {
    const { name, trigger, actionType, payload } = await req.json()

    if (!name || !trigger || !actionType) {
      return NextResponse.json({ error: 'Missing parameters' }, { status: 400 })
    }

    const rule = await prisma.automationRule.create({
      data: {
        projectId: params.projectId,
        name,
        trigger,
        actionType,
        payload: payload || '{}',
      },
    })

    return NextResponse.json(rule, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Database compilation failure' }, { status: 500 })
  }
}
