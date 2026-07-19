import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient, WorkspaceRole } from '@prisma/client'
import { getSession } from '@/lib/auth'

const prisma = new PrismaClient()

export async function POST(req: NextRequest) {
  const user = await getSession()
  if (!user) {
    return NextResponse.json({ error: 'Authentication required' }, { status: 401 })
  }

  try {
    const { name, slug } = await req.json()

    if (!name || !slug) {
      return NextResponse.json({ error: 'Missing parameters' }, { status: 400 })
    }

    const cleanSlug = slug.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

    const existing = await prisma.workspace.findUnique({
      where: { slug: cleanSlug },
    })

    if (existing) {
      return NextResponse.json({ error: 'Workspace handle already in use' }, { status: 400 })
    }

    const ws = await prisma.workspace.create({
      data: {
        name,
        slug: cleanSlug,
      },
    })

    await prisma.workspaceMember.create({
      data: {
        workspaceId: ws.id,
        userId: user.id,
        role: WorkspaceRole.OWNER,
      },
    })

    return NextResponse.json(ws, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Failed to provision' }, { status: 500 })
  }
}
