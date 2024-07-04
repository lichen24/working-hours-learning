import { Request, Response } from "express"
import { StatusCodes } from "http-status-codes"
import { z } from "zod"
import { RequestError } from "../../utils/errors"
import { projectService } from "./project.service"
import { projectUtils } from "./project.utils"
import { projectValidator } from "./project.validator"

// Create a new project
const createProject = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof projectValidator.createProjectValidator
  >["body"]

  const { languages, ...projectCreateData } = body

  await projectService.createProject({
    ...projectCreateData,
    projectPhases: {
      create: {
        startDate: new Date(),
      },
    },
    languages: {
      createMany: {
        data: languages.map((langCode) => ({
          lang: langCode,
        })),
      },
    },
  })

  res.sendStatus(StatusCodes.CREATED)
}

const startNewPhase = async (req: Request, res: Response) => {
  const { startDate } = req.body as z.infer<
    typeof projectValidator.startNewPhaseValidator
  >["body"]
  const projectId = req.params.projectId

  await projectService.startNewPhase(projectId, startDate)

  res.sendStatus(StatusCodes.OK)
}

// Get all projects
const getAllProjects = async (req: Request, res: Response) => {
  const { status } = req.query as z.infer<
    typeof projectValidator.getAllProjectsValidator
  >["query"]
  const projects = await projectService.getAllProjects(status)
  const mappedProjects = projects.map(projectUtils.projectResponseMap)
  res.json(mappedProjects)
}

// Get project by ID
const getProjectById = async (
  req: Request<{ projectId: string }>,
  res: Response
) => {
  const project = await projectService.getProjectById({
    id: req.params.projectId,
  })

  if (!project) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Project not found")
  }

  res.json(projectUtils.projectResponseMap(project))
}



export const projectController = {
  createProject,
  startNewPhase,
  getAllProjects,
  getProjectById,
}
