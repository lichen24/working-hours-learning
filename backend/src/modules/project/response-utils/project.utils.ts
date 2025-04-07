import { Prisma } from "@prisma/client"
import { startOfISOWeek, getISOWeek, formatISO } from "date-fns"

type PrismaProjectPayload = Prisma.ProjectGetPayload<{
  select: typeof projectSelectInput
}>

const projectSelectInput = Prisma.validator<Prisma.ProjectSelect>()({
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
  openPositionsOnProject: {
    select: {
      id: true,
      count: true,
      role: {
        select: {
          name: true,
          rolesOnSkills: { select: { skill: { select: { name: true } } } },
        },
      },
    },
  },
})

/**
 * Map a Prisma project response to a simpler object
 */
const projectResponseMap = (project: PrismaProjectPayload) => {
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

    isUnderNDA: project.isUnderNDA,

    // Opens positions and skills
    openPositionsOnProject: project.openPositionsOnProject.map(
      ({ id, count, role }) => ({
        id: id,
        role: role.name,
        skills: role.rolesOnSkills.map(({ skill }) => skill.name),
        count: count,
      })
    ),

    skillsInProject: project.skillsInProject.map(({ skill }) => skill.name),

    // Dates
    startDate: project.startDate,
    endDate: project.endDate,
    projectPhases: project.projectPhases,
  }
}

const getCurrentWeekDates = () => {
  const now = new Date()
  const startOfWeek = startOfISOWeek(now)

  return {
    currentDateISO: formatISO(now),
    startOfWeekISO: formatISO(startOfWeek),
  }
}

const getISOWeekNumber = (date: Date = new Date()) => {
  return getISOWeek(date)
}

console.log(`Current Week: ${getISOWeekNumber()}`)

export const projectUtils = {
  projectSelectInput,
  projectResponseMap,
  getCurrentWeekDates,
  getISOWeekNumber,
}

export enum ProjectMemberStatus {
  ACTIVE = "ACTIVE",
  INACTIVE = "INACTIVE",
}
