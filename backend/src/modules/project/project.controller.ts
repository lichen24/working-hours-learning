import { Request, Response } from "express"
import { StatusCodes } from "http-status-codes"
import { z } from "zod"
import { projectService } from "./project.service"
import { projectUtils } from "./responseUtils/project.utils"
import { userProjectsUtils } from "./responseUtils/userProjects.utils"
import { projectValidator } from "./project.validator"

/**
 * Function to create a new project
 * creates the first phase for it and adds a language to languages on project
 *
 * Responds with CREATED(201)
 */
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

/**
 * Function to start a new phase in a project
 * Takes ID of the project from URL params
 *
 * Responds with OK(200)
 */
const startNewPhase = async (req: Request, res: Response) => {
  const { startDate } = req.body as z.infer<
    typeof projectValidator.startNewPhaseValidator
  >["body"]

  const { id } = req.params as z.infer<
    typeof projectValidator.startNewPhaseValidator
  >["params"]

  await projectService.startNewPhase(id, startDate)

  res.sendStatus(StatusCodes.OK)
}

/**
 * Function to get all projects
 * Has an optional query in the URL with status( UPCOMING, ONGOING, COMPLETED)
 *
 * Responds with OK(200) and a json which includes an array of mapped projects
 * Includes all the details of the projects
 * Project's info, languages, project members, project phases, open positions
 */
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
  const { id } = req.params as z.infer<
    typeof projectValidator.getProjectByIdValidator
  >["params"]

  const project = await projectService.getProjectById({ id })
  res.status(StatusCodes.OK).json(projectUtils.projectResponseMap(project))
}

/**
 * Function to get projects by user's ID
 * Takes user's ID from URL parameters
 * Maps user's projects using projectUtils response map
 *
 * Responds with OK(200) and a json which includes an array of mapped projects
 * Includes all details of the projects
 */
const getProjectsByUserId = async (req: Request, res: Response) => {
  const { userId } = req.params as z.infer<
    typeof projectValidator.getProjectByUserIdValidator
  >["params"]

  const projects = await projectService.getProjectByUserId({ userId })
  const mappedProjects = projects.map(userProjectsUtils.userProjectResponseMap)
  res.status(StatusCodes.OK).json(mappedProjects)
}
export const projectController = {
  createProject,
  startNewPhase,
  getAllProjects,
  getProjectById,
  getProjectsByUserId,
}
