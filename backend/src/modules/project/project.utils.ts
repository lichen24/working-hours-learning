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
  return {
    // Basic information
    id: project.id,
    name: project.name,
    description: project.description,

    languages: project.languages.map((language) => languageMap[language.lang]),

    // Members
    projectMembers: project.projectMembers.map((member) => ({
      userId: member.user.id,
      firstName: member.user.firstName,
      lastName: member.user.lastName,
      email: member.user.email,
      roles: member.roles.map(
        (rolelsOneProjectMember) => rolelsOneProjectMember.role.name
      ),

      status: member.leftAt
        ? ProjectMemberStatus.INACTIVE
        : ProjectMemberStatus.ACTIVE,
      joinedAt: member.joinedAt,
      leftAt: member.leftAt,
    })),

    isUnderNDA: project.isUnderNDA,

    // Opens positions and skills
    openPositionsOnProject: project.openPositionsOnProject.map((position) => ({
      id: true,
      role: position.role.name,
      skills: position.role.rolesOnSkills.map((skill) => skill.skill.name),
      count: position.count,
    })),

    skillsInProject: project.skillsInProject.map((skill) => skill.skill.name),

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
