import { $Enums, Prisma, ProjectScope } from "@prisma/client"
import { StatusCodes } from "http-status-codes"
import languages from "../../db/languages.json"
import client from "../../db/prisma"
import env from "../../utils/env"
import { RequestError } from "../../utils/errors"

export type LangCode = keyof typeof languages
// ?
type PrismaProjectResponse = Prisma.ProjectGetPayload<{
  select: {
    id: true
    name: true
    description: true
    languages: true
    isUnderNDA: true
    projectManager: {
      select: { id: true; firstName: true; lastName: true; email: true }
    }
    projectOwner: {
      select: { id: true; firstName: true; lastName: true; email: true }
    }
    projectMembers: {
      select: {
        user: {
          select: { id: true; firstName: true; lastName: true; email: true }
        }
        role: { select: { name: true } }
      }
    }
    skillsInProject: {
      select: { skill: { select: { name: true } } }
    }
    startDate: true
    endDate: true
    projectPhase: true
    openPositionsOnProject: {
      select: {
        count: true
        role: {
          select: { name: true }
        }
      }
    }
  }
}>

// Create a new project
const createProject = async (
  name: string,
  description: string,
  scope: ProjectScope,
  projectManagerId: string | undefined,
  projectOwnerId: string,
  status: $Enums.ProjectStatus,
  startDate: string,
  endDate: string,
  languageCodes: LangCode[],
  isUnderNDA: boolean,
  logoId?: string
) => {
  const createdProject = await client.project.create({
    data: {
      name,
      description,
      scope,
      projectManagerId,
      projectOwnerId,
      status,
      startDate,
      endDate,
      languages: {
        createMany: {
          data: languageCodes.map((langCode) => ({
            code: langCode,
          })),
        },
      },
      isUnderNDA,
      logoId,
    },
  })

  return createdProject.id
}

// Delete a project
const deleteProject = async (unique: Prisma.ProjectWhereUniqueInput) => {
  await client.project.delete({ where: unique })
}

// Get all projects with an optional status filter
const getAllProjects = async (status?: $Enums.ProjectStatus) => {
  const projects = await client.project.findMany({
    where: { status },
    select: {
      id: true,
      name: true,
      description: true,
      languages: true,
      isUnderNDA: true,
      projectManager: {
        select: { id: true, firstName: true, lastName: true, email: true },
      },
      projectOwner: {
        select: { id: true, firstName: true, lastName: true, email: true },
      },
      projectMembers: {
        select: {
          user: {
            select: { id: true, firstName: true, lastName: true, email: true },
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
    },
  })

  return projects.map(projectResponseMap)
}

// Get a project by its ID
const getProjectById = async (unique: Prisma.ProjectWhereUniqueInput) => {
  const project = await client.project.findUnique({
    where: unique,
    select: {
      id: true,
      name: true,
      description: true,
      languages: true,
      isUnderNDA: true,
      projectManager: {
        select: { id: true, firstName: true, lastName: true, email: true },
      },
      projectOwner: {
        select: { id: true, firstName: true, lastName: true, email: true },
      },
      projectMembers: {
        select: {
          user: {
            select: { id: true, firstName: true, lastName: true, email: true },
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
    },
  })

  if (project == null) {
    throw new RequestError(
      StatusCodes.INTERNAL_SERVER_ERROR,
      "Project not found"
    )
  }

  return projectResponseMap(project)
}

/**
 * Map a Prisma project response to a simpler object
 */
const projectResponseMap = (project: PrismaProjectResponse) => {
  return {
    // Basic information
    id: project.id,
    name: project.name,
    description: project.description,
    logoUrl: `${env.BACKEND_HOST}/api/v1/project/logo/${project.id}`,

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

export const projectService = {
  createProject,
  deleteProject,
  getAllProjects,
  getProjectById,
}
