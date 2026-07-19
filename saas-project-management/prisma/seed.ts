import { PrismaClient, SystemRole, WorkspaceRole, ProjectRole, ProjectStatus, TaskStatus, TaskPriority } from '@prisma/client'
import * as bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  const adminPassword = await bcrypt.hash('AdminSecure2026!', 12)
  const memberPassword = await bcrypt.hash('MemberSecure2026!', 12)

  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@acme.com' },
    update: {},
    create: {
      email: 'admin@acme.com',
      name: 'Jane Doe',
      passwordHash: adminPassword,
      role: SystemRole.ADMIN,
    },
  })

  const standardUser = await prisma.user.upsert({
    where: { email: 'developer@acme.com' },
    update: {},
    create: {
      email: 'developer@acme.com',
      name: 'John Dev',
      passwordHash: memberPassword,
      role: SystemRole.USER,
    },
  })

  const workspace = await prisma.workspace.upsert({
    where: { slug: 'acme-corp' },
    update: {},
    create: {
      name: 'Acme Corporation',
      slug: 'acme-corp',
    },
  })

  await prisma.workspaceMember.upsert({
    where: { workspaceId_userId: { workspaceId: workspace.id, userId: adminUser.id } },
    update: {},
    create: {
      workspaceId: workspace.id,
      userId: adminUser.id,
      role: WorkspaceRole.OWNER,
    },
  })

  await prisma.workspaceMember.upsert({
    where: { workspaceId_userId: { workspaceId: workspace.id, userId: standardUser.id } },
    update: {},
    create: {
      workspaceId: workspace.id,
      userId: standardUser.id,
      role: WorkspaceRole.MEMBER,
    },
  })

  const project = await prisma.project.create({
    data: {
      workspaceId: workspace.id,
      name: 'Apollo Platform Expansion',
      description: 'Core Next-Gen Enterprise Suite Migration',
      status: ProjectStatus.ACTIVE,
    },
  })

  await prisma.projectMember.createMany({
    data: [
      { projectId: project.id, userId: adminUser.id, role: ProjectRole.ADMIN },
      { projectId: project.id, userId: standardUser.id, role: ProjectRole.MEMBER },
    ],
  })

  const labelBug = await prisma.label.create({
    data: { workspaceId: workspace.id, name: 'bug', color: '#EF4444' },
  })
  const labelFeature = await prisma.label.create({
    data: { workspaceId: workspace.id, name: 'feature', color: '#3B82F6' },
  })

  const task1 = await prisma.task.create({
    data: {
      projectId: project.id,
      title: 'Architect Secure Database Encryption Schema',
      description: 'Establish secure field level encryption models for confidential documents.',
      status: TaskStatus.IN_PROGRESS,
      priority: TaskPriority.URGENT,
      creatorId: adminUser.id,
      assigneeId: standardUser.id,
      position: 1000.0,
      isRecurring: false,
    },
  })

  await prisma.taskLabel.create({
    data: { taskId: task1.id, labelId: labelFeature.id },
  })

  const task2 = await prisma.task.create({
    data: {
      projectId: project.id,
      title: 'Audit Webhook Deserialization Handlers',
      description: 'Ensure incoming payloads do not resolve local entities recursively.',
      status: TaskStatus.TODO,
      priority: TaskPriority.HIGH,
      creatorId: adminUser.id,
      assigneeId: adminUser.id,
      position: 2000.0,
      isRecurring: false,
    },
  })

  await prisma.taskLabel.create({
    data: { taskId: task2.id, labelId: labelBug.id },
  })

  await prisma.auditLog.create({
    data: {
      workspaceId: workspace.id,
      userId: adminUser.id,
      action: 'WORKSPACE_INITIALIZED',
      entity: 'Workspace',
      entityId: workspace.id,
      details: 'Successfully seeded platform structures',
      ipAddress: '127.0.0.1',
    },
  })

  console.log('Database successfully seeded.')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
