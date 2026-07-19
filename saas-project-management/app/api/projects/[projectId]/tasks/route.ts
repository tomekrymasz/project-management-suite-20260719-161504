import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient, ProjectRole, TaskStatus, TaskPriority } from '@prisma/client'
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
    ProjectRole.MEMBER,
  ])

  if (!authorized) {
    return NextResponse.json({ error: 'Unauthorized project node access' }, { status: 403 })
  }

  try {
    const { title, description, priority, status } = await req.json()

    if (!title) {
      return NextResponse.json({ error: 'Title required' }, { status: 400 })
    }

    const task = await prisma.task.create({
      data: {
        projectId: params.projectId,
        title,
        description,
        priority: priority as TaskPriority || TaskPriority.MEDIUM,
        status: status as TaskStatus || TaskStatus.TODO,
        creatorId: user.id,
      },
    })

    return NextResponse.json(task, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Database compilation failure' }, { status: 500 })
  }
}
