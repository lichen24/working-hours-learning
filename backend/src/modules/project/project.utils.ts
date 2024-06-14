import { Prisma } from "@prisma/client"
import { languageMap } from "../../db/languages"

type PrismaProjectPayload = Prisma.ProjectGetPayload<{
  select: typeof projectSelectInput
}>

const projectSelectInput = Prisma.validator<Prisma.ProjectSelect>()({
  id: true,
  name: true,
  description: true,
  languages: true,
  isUnderNDA: true,
  type: true,
  status: true,
  projectMembers: {
    select: {
      joinedAt: true,
      leftAt: true,
      user: {
        select: {
          id: true,
          firstName: true,
          lastName: true,
          email: true,
        },
      },
      roles: { select: { role: { select: { name: true } } } },
    },
  },
  skillsInProject: {
    select: { skill: { select: { name: true } } },
  },
  startDate: true,
  endDate: true,
  projectPhases: true,
  openPositionsOnProject: {
    select: {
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
  return {
    // Basic information
    id: project.id,
    name: project.name,
    description: project.description,
    type: project.type,
    status: project.status,

    languages: project.languages.map(({ lang }) => languageMap[lang]),

    // Members
    projectMembers: project.projectMembers.map((member) => ({
      userId: member.user.id,
      firstName: member.user.firstName,
      lastName: member.user.lastName,
      email: member.user.email,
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
      ({ count, role }) => ({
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

export const projectUtils = {
  projectSelectInput,
  projectResponseMap,
}

export enum ProjectMemberStatus {
  ACTIVE = "ACTIVE",
  INACTIVE = "INACTIVE",
}
