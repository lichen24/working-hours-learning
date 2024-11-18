import { Request, Response } from "express"
import { StatusCodes } from "http-status-codes"
import { z } from "zod"
import { projectService } from "./project.service"
import { projectValidator } from "./project.validator"
import { projectUtils } from "./response-utils/project.utils"
import { userProjectsUtils } from "./response-utils/userProjects.utils"

// Function to get all projects
const getAllProjects = async (req: Request, res: Response) => {
  const { status } = req.query as z.infer<
    typeof projectValidator.getAllProjectsValidator
  >["query"]

  const projects = await projectService.getAllProjects({ status })
  const mappedProjects = projects.map(projectUtils.projectResponseMap)
  res.status(StatusCodes.OK).json(mappedProjects)
}

// Get project by ID
const getProjectById = async (req: Request, res: Response) => {
  const { projectId } = req.params as z.infer<
    typeof projectValidator.getProjectByIdValidator
  >["params"]

  const project = await projectService.getProjectById({ id: projectId })
  res.status(StatusCodes.OK).json(projectUtils.projectResponseMap(project))
}

// Function to get projects by user's ID
const getProjectsByUserId = async (req: Request, res: Response) => {
  const { userId } = req.params as z.infer<
    typeof projectValidator.getProjectByUserIdValidator
  >["params"]

  const projects = await projectService.getProjectByUserId({ userId })
  const mappedProjects = projects.map(userProjectsUtils.userProjectResponseMap)
  res.status(StatusCodes.OK).json(mappedProjects)
}

// Function to get project history by user's ID
const getProjectHistoryByUserId = async (req: Request, res: Response) => {
  const { userId } = req.params as z.infer<
    typeof projectValidator.getProjectByUserIdValidator
  >["params"]

  const projects = await projectService.getProjectHistoryByUserId({ userId })
  const mappedProjects = projects.map(
    userProjectsUtils.userProjectHistoryResponseMap
  )
  res.status(StatusCodes.OK).json(mappedProjects)
}
// Function to create a new project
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

// Function to start a new phase in a project
const startNewPhase = async (req: Request, res: Response) => {
  const { startDate } = req.body as z.infer<
    typeof projectValidator.startNewPhaseValidator
  >["body"]

  const { projectId } = req.params as z.infer<
    typeof projectValidator.startNewPhaseValidator
  >["params"]

  await projectService.startNewPhase(projectId, startDate)

  res.sendStatus(StatusCodes.OK)
}

// Function to update an existing project by project ID, without language
const updateProjectById = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof projectValidator.updateProjectValidator
  >["body"]

  const { projectId } = req.params as z.infer<
    typeof projectValidator.updateProjectValidator
  >["params"]

  await projectService.updateProject({ id: projectId }, body)

  res.sendStatus(StatusCodes.OK)
}

// Delete an existing project by it's ID
// ! Does not work
const deleteProjectById = async (req: Request, res: Response) => {
  const { projectId } = req.params as z.infer<
    typeof projectValidator.getProjectByIdValidator
  >["params"]

  await projectService.deleteProject({ id: projectId })

  res.sendStatus(StatusCodes.OK)
}

export const projectController = {
  getAllProjects,
  getProjectById,
  getProjectsByUserId,
  getProjectHistoryByUserId,
  createProject,
  startNewPhase,
  updateProjectById,
  deleteProjectById,
}
