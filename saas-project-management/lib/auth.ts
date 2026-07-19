import { jwtVerify, SignJWT } from 'jose'
import { cookies } from 'next/headers'
import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient, User, WorkspaceRole, ProjectRole } from '@prisma/client'

const JWT_SECRET_KEY = new TextEncoder().encode(
  process.env.JWT_SECRET || 'fallback-extremely-long-secret-key-for-development-only-minimum-32-chars'
)

const prisma = new PrismaClient()

export interface TokenPayload {
  userId: string
  email: string
  role: string
}

export async function encryptToken(payload: TokenPayload): Promise<string> {
  return await new SignJWT({ ...payload })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(JWT_SECRET_KEY)
}

export async function decryptToken(token: string): Promise<TokenPayload | null> {
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET_KEY)
    return payload as unknown as TokenPayload
  } catch {
    return null
  }
}

export async function getSession(): Promise<User | null> {
  const token = cookies().get('session_token')?.value
  if (!token) return null

  const decoded = await decryptToken(token)
  if (!decoded) return null

  return await prisma.user.findUnique({
    where: { id: decoded.userId },
  })
}

export async function checkWorkspacePermission(
  userId: string,
  workspaceId: string,
  allowedRoles: WorkspaceRole[]
): Promise<boolean> {
  const member = await prisma.workspaceMember.findUnique({
    where: {
      workspaceId_userId: {
        workspaceId,
        userId,
      },
    },
  })
  if (!member) return false
  return allowedRoles.includes(member.role)
}

export async function checkProjectPermission(
  userId: string,
  projectId: string,
  allowedRoles: ProjectRole[]
): Promise<boolean> {
  const member = await prisma.projectMember.findUnique({
    where: {
      projectId_userId: {
        projectId,
        userId,
      },
    },
  })
  if (!member) return false
  return allowedRoles.includes(member.role)
}
