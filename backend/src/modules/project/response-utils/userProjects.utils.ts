import { Prisma } from "@prisma/client"

type PrismaProjectPayload = Prisma.ProjectGetPayload<{
  select: typeof userProjectSelectInput
}>

const userProjectSelectInput = Prisma.validator<Prisma.ProjectSelect>()({
  id: true,
  name: true,
  description: true,
  languages: {
    select: {
      language: true,
    },
  },
  isUnderNDA: true,
  type: true,
  status: true,
  skillsInProject: {
    select: { skill: { select: { name: true } } },
  },
  startDate: true,
  endDate: true,
  projectPhases: {
    include: {
      projectMembers: {
        select: {
          joinedAt: true,
          leftAt: true,
          user: {
            select: {
              id: true,
              firstName: true,
              lastName: true,
              account: { select: { username: true } },
            },
          },
          roles: { select: { role: { select: { name: true } } } },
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
    description: project.description,
    type: project.type,
    status: project.status,
    isUnderNDA: project.isUnderNDA,

    languages: project.languages.map((language) => language.language),

    // Members
    projectMembers: latestProjectPhase.projectMembers.map((member) => ({
      userId: member.user.id,
      firstName: member.user.firstName,
      lastName: member.user.lastName,
      email: member.user.account.username,
      roles: member.roles.map(({ role }) => role.name),

      status: member.leftAt
        ? ProjectMemberStatus.INACTIVE
        : ProjectMemberStatus.ACTIVE,
      joinedAt: member.joinedAt,
      leftAt: member.leftAt,
    })),

    // Dates
    startDate: project.startDate,
    endDate: project.endDate,
  }
}

const userProjectHistoryResponseMap = (project: PrismaProjectPayload) => {
  const projectPhases = project.projectPhases.find((phase) =>
    phase.projectMembers.some(
      (member) => member.user.id === member.user.id && member.leftAt
    )
  )
  if (!projectPhases) {
    return
  }
  return {
    // Basic information
    id: project.id,
    name: project.name,
    description: project.description,
    type: project.type,
    status: project.status,
    isUnderNDA: project.isUnderNDA,

    languages: project.languages.map((language) => language.language),

    // Members
    projectMembers: projectPhases.projectMembers.map((member) => ({
      userId: member.user.id,
      firstName: member.user.firstName,
      lastName: member.user.lastName,
      email: member.user.account.username,
      roles: member.roles.map(({ role }) => role.name),

      status: member.leftAt
        ? ProjectMemberStatus.INACTIVE
        : ProjectMemberStatus.ACTIVE,
      joinedAt: member.joinedAt,
      leftAt: member.leftAt,
    })),

    // Dates
    startDate: project.startDate,
    endDate: project.endDate,
  }
}

export const userProjectsUtils = {
  userProjectSelectInput,
  userProjectResponseMap,
  userProjectHistoryResponseMap,
}

export enum ProjectMemberStatus {
  ACTIVE = "ACTIVE",
  INACTIVE = "INACTIVE",
}
