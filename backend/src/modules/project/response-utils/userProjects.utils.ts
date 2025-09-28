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
  projectPhases: {
    include: {
      projectMembers: {
        select: {
          joinedAt: true,
          leftAt: true,
          roleId: true,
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
  const latestProjectPhase = project.projectPhases.reduce((max, obj) =>
    obj.phase > max.phase ? obj : max
  )

  return {
    // Basic information
    id: project.id,
    name: project.name,
    type: project.type,
    status: project.status,
    // user info
    joinedAt: latestProjectPhase.projectMembers[0]?.joinedAt,
    leftAt: latestProjectPhase.projectMembers[0]?.leftAt,
    roles: latestProjectPhase.projectMembers.map((member) => member.roleId),
    roleNames: latestProjectPhase.projectMembers.map(
      (member) => member.role.name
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
