import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export interface SqlAuditLogReport {
  id: string
  action: string
  user_email: string
  created_at: string
}

/**
 * Executes a parameter-safe query to prevent dynamic SQL injection vectors.
 * Implements strict type assertions and clean parameter mapping.
 */
export async function getAuditReportSafe(
  workspaceId: string,
  searchPattern: string,
  limit: number,
  offset: number
): Promise<SqlAuditLogReport[]> {
  const safePattern = `%${searchPattern.replace(/[%_]/g, '\\$&')}%`
  const safeLimit = Math.max(1, Math.min(100, limit))
  const safeOffset = Math.max(0, offset)

  return await prisma.$queryRaw<SqlAuditLogReport[]>`
    SELECT 
      a.id, 
      a.action, 
      u.email as user_email, 
      a."createdAt"::text as created_at
    FROM "AuditLog" a
    LEFT JOIN "User" u ON a."userId" = u.id
    WHERE a."workspaceId" = ${workspaceId}
      AND (a.action ILIKE ${safePattern} OR a.details ILIKE ${safePattern})
    ORDER BY a."createdAt" DESC
    LIMIT ${safeLimit}
    OFFSET ${safeOffset}
  `
}
