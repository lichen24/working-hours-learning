import { Prisma } from "@prisma/client"

type PrismaProjectPayload = Prisma.ProjectGetPayload<{
  select: typeof projectSelectInput
}>

const projectSelectInput = Prisma.validator<Prisma.ProjectSelect>()({
  id: true,
  name: true,
  description: true,
  languages: true,
  isUnderNDA: true,
  projectManager: {
    select: {
      id: true,
      firstName: true,
      lastName: true,
      email: true,
    },
  },
  projectOwner: {
    select: {
      id: true,
      firstName: true,
      lastName: true,
      email: true,
    },
  },
  projectMembers: {
    select: {
      user: {
        select: {
          id: true,
          firstName: true,
          lastName: true,
          email: true,
        },
      },
      role: { select: { name: true } },
    },
  },
  skillsInProject: {
    select: { skill: { select: { name: true } } },
  },
  startDate: true,
  endDate: true,
  projectPhase: true,
  openPositionsOnProject: {
    select: {
      count: true,
      role: {
        select: { name: true },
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

    // Members
    projectManager: project.projectManager,
    projectOwner: project.projectOwner,
    projectMembers: project.projectMembers.map((member) => ({
      userId: member.user.id,
      firstName: member.user.firstName,
      lastName: member.user.lastName,
      email: member.user.email,
      role: member.role.name,
    })),

    isUnderNDA: project.isUnderNDA,

    // Opens positions and skills
    openPositionsOnProject: project.openPositionsOnProject.map((position) => ({
      role: position.role.name,
      count: position.count,
    })),

    skillsInProject: project.skillsInProject.map((skill) => skill.skill.name),

    // Dates
    startDate: project.startDate,
    endDate: project.endDate,
    projectPhase: project.projectPhase,
  }
}

export const projectUtils = {
  projectSelectInput,
  projectResponseMap,
}
