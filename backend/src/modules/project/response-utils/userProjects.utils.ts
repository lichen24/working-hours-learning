import { Prisma } from "@prisma/client"

type PrismaProjectPayload = Prisma.ProjectGetPayload<{
  select: typeof userProjectSelectInput
}>

const userProjectSelectInput = Prisma.validator<Prisma.ProjectSelect>()({
  id: true,
  name: true,
  type: true,
  status: true,

  startDate: true,
  endDate: true,
  projectMembers: {
    select: {
      joinedAt: true,
      leftAt: true,
      projectMemberRoles: {
        select: {
          role: {
            select: {
              id: true,
              name: true,
            },
          },
        },
      },
    },
  },
})

/**
 * Map a Prisma project response to a simpler object
 */
const userProjectResponseMap = (project: PrismaProjectPayload) => {
  // Get the latest project phase

  return {
    // Basic information
    id: project.id,
    name: project.name,
    type: project.type,
    status: project.status,
    // user info
    joinedAt: project.projectMembers[0]?.joinedAt,
    leftAt: project.projectMembers[0]?.leftAt,
    roles: project.projectMembers[0]?.projectMemberRoles.map((t) => t.role.id),
    roleNames: project.projectMembers[0]?.projectMemberRoles.map(
      (t) => t.role.name
    ),
  }
}

export const userProjectsUtils = {
  userProjectSelectInput,
  userProjectResponseMap,
}

export enum ProjectMemberStatus {
  ACTIVE = "ACTIVE",
  INACTIVE = "INACTIVE",
}
