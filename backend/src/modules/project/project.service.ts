import { $Enums, Prisma, ProjectScope } from "@prisma/client"
import languages from "../../db/languages.json"
import client from "../../db/prisma"
import { projectUtils } from "./project.utils"

export type LangCode = keyof typeof languages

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
  return await client.project.findMany({
    where: { status },
    select: projectUtils.projectSelectInput,
  })
}

// Get a project by its ID
const getProjectById = async (unique: Prisma.ProjectWhereUniqueInput) => {
  return await client.project.findUnique({
    where: unique,
    select: projectUtils.projectSelectInput,
  })
}

export const projectService = {
  createProject,
  deleteProject,
  getAllProjects,
  getProjectById,
}
