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
        where: { roleId: "manager" },
        select: { user: { select: { firstName: true, lastName: true } } },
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
  projectPhases: ({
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
  } & {
    id: string
    startDate: Date
    endDate: Date | null
    phase: number
    projectId: string
  })[]
) => {
  const latestProjectPhase = projectPhases.find(
    (phase) => phase.endDate === null
  )
  const filteredProjectMembers = latestProjectPhase?.projectMembers.filter(
    (member) => member.leftAt === null && member.role.id.match(roleId)
  )

  if (filteredProjectMembers) {
    return count - filteredProjectMembers.length
  } else {
    return count
  }
}

const getMemberCount = (
  projectPhases: ({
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
  } & {
    id: string
    startDate: Date
    endDate: Date | null
    phase: number
    projectId: string
  })[]
) => {
  let count = 0

  projectPhases.map((phase) => {
    const activeMembers = phase.projectMembers.filter(
      (member) => member.leftAt === null
    )
    count += activeMembers.length
  })

  return count
}

/**
 * Map a Prisma project response to a simpler object
 */
const projectResponseMap = (project: PrismaProjectPayload) => {
  // Get the latest project phase
  const latestProjectPhase = project.projectPhases.reduce((max, obj) =>
    obj.phase > max.phase ? obj : max
  )
  const membersOnProjects = latestProjectPhase.projectMembers.map((member) => ({
    userId: member.user.id,
    firstName: member.user.firstName,
    lastName: member.user.lastName,
    email: member.user.account.username,
    roles: latestProjectPhase.projectMembers.reduce(
      (acc: { id: string; name: string }[], mem) => {
        if (mem.user.id === member.user.id) {
          acc.push({
            id: mem.role.id,
            name: mem.role.name,
          })
        }
        return acc
      },
      []
    ),

    status: member.leftAt
      ? ProjectMemberStatus.INACTIVE
      : ProjectMemberStatus.ACTIVE,
    joinedAt: member.joinedAt,
    leftAt: member.leftAt,
  }))
  const membersOnProjectsFiltered = membersOnProjects.reduce(
    (acc: typeof membersOnProjects, mem) => {
      const isDuplicate = acc.some((obj) => obj.userId === mem.userId)
      if (!isDuplicate) {
        acc.push(mem)
      }
      return acc
    },
    []
  )
  const now: Date = new Date(Date.now())
  const overdue =
    project.endDate == null
      ? false
      : now > project.endDate && project.status == "ONGOING"
        ? true
        : false

  return {
    // Basic information
    id: project.id,
    name: project.name,
    description: project.description,
    type: project.type,
    status: project.status,
    projectOwner: project.projectOwner,

    languages: project.languages.map((language) => language.language),

    // Members
    projectMembers: membersOnProjectsFiltered,
    memberCount: getMemberCount(project.projectPhases),

    isUnderNDA: project.isUnderNDA,

    // Opens positions and skills
    openPositionsOnProject: project.openPositionsOnProject.map(
      ({ id, role, count, skillsOnOpenPositions }) => ({
        id: id,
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

    // Dates
    startDate: project.startDate,
    deadLine: project.deadLine,
    endDate: project.endDate,
    applicationDeadline: project.applicationDeadline,
    projectPhases: project.projectPhases,
    overdue: overdue,
  }
}

/**
 * Combine projectAdmin query and openPositionCount to single simple object.
 */
const projectAdminCombine = (
  projects: PrismaAdminProjectPayload[],
  openPositionCounts: (Prisma.PickEnumerable<
    Prisma.OpenPositionsOnProjectGroupByOutputType,
    "projectId"[]
  > & {
    _sum: {
      count: number | null
    }
  })[]
) => {
  return projects.map((project) => ({
    id: project.id,
    name: project.name,
    type: project.type,
    status: project.status,
    language: project.languages.map((l) => l.lang),
    projectManagers: project.projectPhases.map((phase) =>
      phase.projectMembers.map(
        (member) => member.user.firstName + " " + member.user.lastName
      )
    ),
    technologies: project.skillsInProject.map((s) => s.skill.name),
    openApplications: project._count.applications,
    memberCount:
      project.projectPhases
        .map((p) => p._count.projectMembers)
        .reduce((s, v) => s + v) || 0,
    openPositions:
      Math.max(
        Number(
          openPositionCounts.find((p) => p.projectId.includes(project.id))?._sum
            .count
        ) -
          project.projectPhases
            .map((p) => p._count.projectMembers)
            .reduce((s, v) => s + v)
      ) || 0,
  }))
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
  adminProjectSelectInput,
  projectResponseMap,
  projectAdminCombine,
  getCurrentWeekDates,
  getISOWeekNumber,
}

export enum ProjectMemberStatus {
  ACTIVE = "ACTIVE",
  INACTIVE = "INACTIVE",
}
