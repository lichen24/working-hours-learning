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
  projectMembers: {
    select: {
      joinedAt: true,
      leftAt: true,
      phase: true,
      projectPhase: {
        select: {
          phase: true,
          isActive: true,
          startDate: true,
          endDate: true,
        },
      },
      user: {
        select: {
          id: true,
          firstName: true,
          lastName: true,
          account: { select: { username: true } },
        },
      },
      projectMemberRoles: {
        select: {
          startDate: true,
          endDate: true,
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
  projectMembers: {
    where: { leftAt: null },
    select: {
      user: {
        select: { firstName: true, lastName: true, id: true },
      },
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
  languages: { select: { lang: true } },
  skillsInProject: {
    where: { skill: { type: "TECHNOLOGY" } },
    select: { skill: { select: { name: true } } },
  },
})

const getOpenPositionCount = (
  roleId: string,
  count: number,
  projectMembers: {
    leftAt: Date | null
    joinedAt: Date
    user: {
      id: string
      firstName: string
      lastName: string
      account: { username: string }
    }
    projectMemberRoles: {
      role: { id: string; name: string }
    }[]
  }[]
) => {
  const activeMembersWithRole = projectMembers.filter((member) => {
    return (
      member.leftAt === null &&
      member.projectMemberRoles.some(
        (memberRole) => memberRole.role.id === roleId
      )
    )
  }).length

  return count - activeMembersWithRole
}

const getMemberCount = (
  projectMembers: {
    leftAt: Date | null
    joinedAt: Date
    user: {
      id: string
      firstName: string
      lastName: string
      account: { username: string }
    }
    projectMemberRoles: {
      role: { id: string; name: string }
    }[]
  }[]
) => {
  const activeMembers = projectMembers.filter(
    (member) => member.leftAt === null
  )
  return activeMembers.length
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
  phase: string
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

  for (const member of project.projectMembers) {
    const userId = member.user.id

    for (const memberRole of member.projectMemberRoles) {
      const roleData: ProjectMemberRole = {
        id: memberRole.role.id,
        name: memberRole.role.name,
        joinedAt: memberRole.startDate,
        leftAt: memberRole.endDate,
        status: memberRole.endDate
          ? ProjectMemberStatus.INACTIVE
          : ProjectMemberStatus.ACTIVE,
        phase: member.projectPhase?.phase ?? "",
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
    }
  }

  const getCurrentScrumMaster = (projectMembers: ProjectMemberMapped[]) => {
    const currentScrumMaster = projectMembers.find((member) =>
      member.roles.some(
        (role) => role.name === "Scrum Master" && role.leftAt === null
      )
    )
    if (currentScrumMaster) {
      return `${currentScrumMaster.firstName} ${currentScrumMaster.lastName}`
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
    memberCount: getMemberCount(project.projectMembers),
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
        count: getOpenPositionCount(role.id, count, project.projectMembers),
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
    projectPhases: project.projectMembers,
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
    // All active members
    const members = project.projectMembers
    const totalMembers = new Set(members.map((member) => member.user.id)).size
    // Filter and map scrum masters in their own list
    const scrumMastersMap = new Map(
      members
        .filter((member) =>
          member.projectMemberRoles.some(
            (role) => role.role.name === "Scrum Master"
          )
        )
        .map((member) => [
          member.user.id,
          {
            id: member.user.id,
            name: `${member.user.firstName} ${member.user.lastName}`,
          },
        ])
    )
    const scrumMasters = Array.from(scrumMastersMap.values())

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
      projectManagers: scrumMasters,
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
