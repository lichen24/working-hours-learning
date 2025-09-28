import { Prisma } from "@prisma/client"
import { formatISO, getISOWeek, startOfISOWeek } from "date-fns"

type PrismaProjectPayload = Prisma.ProjectGetPayload<{
  select: typeof projectSelectInput
}>

type PrismaAdminProjectPayload = Prisma.ProjectGetPayload<{
  select: typeof adminProjectSelectInput
}>

const projectSelectInput = Prisma.validator<Prisma.ProjectSelect>()({
  id: true,
  name: true,
  description: true,
  projectOwner: true,
  languages: {
    select: {
      language: true,
    },
  },
  isUnderNDA: true,
  type: true,
  status: true,
  skillsInProject: {
    select: { skill: { select: { id: true, name: true } } },
  },
  startDate: true,
  endDate: true,
  deadLine: true,
  applicationDeadline: true,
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
          role: {
            select: {
              id: true,
              name: true,
            },
          },
        },
        orderBy: {
          role: {
            name: "asc",
          },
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
          id: true,
          name: true,
        },
      },
      skillsOnOpenPositions: {
        select: { skill: { select: { id: true, name: true } } },
      },
    },
  },
  applications: {
    select: {
      id: true,
      applicantId: true,
      status: true,
      appliedAt: true,
    },
  },
})

const adminProjectSelectInput = Prisma.validator<Prisma.ProjectSelect>()({
  id: true,
  name: true,
  type: true,
  status: true,
  _count: {
    select: {
      openPositionsOnProject: true,
      applications: { where: { status: "OPEN" } },
    },
  },
  projectPhases: {
    select: {
      _count: { select: { projectMembers: { where: { leftAt: null } } } },
      projectMembers: {
        where: {
          role: {
            name: "Scrum Master",
          },
        },
        select: {
          leftAt: true,
          user: { select: { firstName: true, lastName: true, id: true } },
        },
      },
    },
  },
  languages: { select: { lang: true } },
  skillsInProject: {
    where: { skill: { type: "TECHNOLOGY" } },
    select: { skill: { select: { name: true } } },
  },
})

const getOpenPositionCount = (
  roleId: string,
  count: number,
  projectPhases: {
    projectMembers: {
      leftAt: Date | null
      joinedAt: Date
      user: {
        id: string
        firstName: string
        lastName: string
        account: { username: string }
      }
      role: { id: string; name: string }
    }[]
    id: string
    startDate: Date
    endDate: Date | null
    phase: number
    projectId: string
  }[]
) => {
  const latestProjectPhase = projectPhases.find(
    (phase) => phase.endDate === null
  )
  const filteredProjectMembers = latestProjectPhase?.projectMembers.filter(
    (member) => member.leftAt === null && member.role.id.match(roleId)
  )

  return filteredProjectMembers ? count - filteredProjectMembers.length : count
}

const getMemberCount = (
  projectPhases: {
    projectMembers: {
      leftAt: Date | null
      joinedAt: Date
      user: {
        id: string
        firstName: string
        lastName: string
        account: { username: string }
      }
      role: { id: string; name: string }
    }[]
    id: string
    startDate: Date
    endDate: Date | null
    phase: number
    projectId: string
  }[]
) => {
  return projectPhases.reduce((count, phase) => {
    const activeMembers = phase.projectMembers.filter(
      (member) => member.leftAt === null
    )
    return count + activeMembers.length
  }, 0)
}

export enum ProjectMemberStatus {
  ACTIVE = "ACTIVE",
  INACTIVE = "INACTIVE",
}

interface ProjectMemberRole {
  id: string
  name: string
  joinedAt: Date
  leftAt: Date | null
  status: ProjectMemberStatus
  phase: number
}

interface ProjectMemberMapped {
  userId: string
  firstName: string
  lastName: string
  email: string
  roles: ProjectMemberRole[]
}

const projectResponseMap = (project: PrismaProjectPayload) => {
  const membersMap = new Map<string, ProjectMemberMapped>()

  project.projectPhases.forEach((phase) => {
    phase.projectMembers.forEach((member) => {
      const userId = member.user.id

      const roleData: ProjectMemberRole = {
        id: member.role.id,
        name: member.role.name,
        joinedAt: member.joinedAt,
        leftAt: member.leftAt,
        status: member.leftAt
          ? ProjectMemberStatus.INACTIVE
          : ProjectMemberStatus.ACTIVE,
        phase: phase.phase,
      }

      if (!membersMap.has(userId)) {
        membersMap.set(userId, {
          userId,
          firstName: member.user.firstName,
          lastName: member.user.lastName,
          email: member.user.account.username,
          roles: [roleData],
        })
      } else {
        membersMap.get(userId)!.roles.push(roleData)
      }
    })
  })

  const getCurrentScrumMaster = (projectMembers: ProjectMemberMapped[]) => {
    const currentScrumMaster = projectMembers.find((member) =>
      member.roles.some(
        (role) => role.name === "Scrum Master" && role.leftAt === null
      )
    )
    if (currentScrumMaster) {
      return currentScrumMaster.firstName + " " + currentScrumMaster.lastName
    }
  }

  const projectMembers: ProjectMemberMapped[] = Array.from(membersMap.values())
  const now = new Date()
  const overdue =
    project.endDate != null &&
    now > project.endDate &&
    project.status === "ONGOING"

  return {
    id: project.id,
    name: project.name,
    description: project.description,
    type: project.type,
    status: project.status,
    projectOwner: project.projectOwner,
    scrumMaster: getCurrentScrumMaster(projectMembers),
    languages: project.languages.map((language) => language.language),

    projectMembers,
    memberCount: getMemberCount(project.projectPhases),
    isUnderNDA: project.isUnderNDA,

    openPositionsOnProject: project.openPositionsOnProject.map(
      ({ id, role, count, skillsOnOpenPositions }) => ({
        id,
        roleId: role.id,
        role: role.name,
        skills: skillsOnOpenPositions.map(({ skill }) => ({
          id: skill.id,
          name: skill.name,
        })),
        count: getOpenPositionCount(role.id, count, project.projectPhases),
        totalCount: count,
      })
    ),

    skillsInProject: project.skillsInProject.map(({ skill }) => ({
      id: skill.id,
      name: skill.name,
    })),

    applications: project.applications,
    applicationCount: project.applications.length,

    startDate: project.startDate,
    deadLine: project.deadLine,
    endDate: project.endDate,
    applicationDeadline: project.applicationDeadline,
    projectPhases: project.projectPhases,
    overdue,
  }
}

/**
 * Combine projectAdmin query into a simple object.
 */
const projectAdminCombine = (
  projects: PrismaAdminProjectPayload[],
  openPositionCounts: (Prisma.PickEnumerable<
    Prisma.OpenPositionsOnProjectGroupByOutputType,
    "projectId"
  > & { _sum: { count: number | null } })[]
) => {
  return projects.map((project) => {
    // Collect all active managers with IDs
    const projectManagers = project.projectPhases
      .flatMap((phase) =>
        phase.projectMembers
          .filter((member) => member.leftAt === null)
          .map((member) => ({
            id: member.user.id,
            name: `${member.user.firstName} ${member.user.lastName}`,
          }))
      )
      // Remove duplicates by user ID
      .reduce<Map<string, { id: string; name: string }>>((map, manager) => {
        if (!map.has(manager.id)) map.set(manager.id, manager)
        return map
      }, new Map())
      .values()

    // Flatten to array
    const managersArray = Array.from(projectManagers)

    // Count total active members across all phases
    const totalMembers = project.projectPhases.reduce((sum, phase) => {
      const activeMembers = phase.projectMembers.filter(
        (member) => member.leftAt === null
      )
      return sum + activeMembers.length
    }, 0)

    // Open positions (sum of counts minus total active members, clamped to 0)
    const totalOpenPositions = Math.max(
      Number(
        openPositionCounts.find((p) => p.projectId === project.id)?._sum.count
      ) - totalMembers,
      0
    )

    return {
      id: project.id,
      name: project.name,
      type: project.type,
      status: project.status,
      language: project.languages.map((l) => l.lang),
      projectManagers: managersArray,
      technologies: project.skillsInProject.map((s) => s.skill.name),
      openApplications: project._count.applications,
      memberCount: totalMembers,
      openPositions: totalOpenPositions,
    }
  })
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

export const projectUtils = {
  projectSelectInput,
  adminProjectSelectInput,
  projectResponseMap,
  projectAdminCombine,
  getCurrentWeekDates,
  getISOWeekNumber,
}
