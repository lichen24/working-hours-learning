import { Request, Response } from "express"
import { StatusCodes } from "http-status-codes"
import { z } from "zod"
import { projectService } from "./project.service"
import { projectValidator } from "./project.validator"
import { projectUtils } from "./response-utils/project.utils"
import { userProjectsUtils } from "./response-utils/userProjects.utils"

const getAllProjects = async (req: Request, res: Response) => {
  const { status } = req.query as z.infer<
    typeof projectValidator.getAllProjectsValidator
  >["query"]

  const projects = await projectService.getAllProjects({ status })
  const mappedProjects = projects.map(projectUtils.projectResponseMap)

  res.status(StatusCodes.OK).json(mappedProjects)
}

const getAllProjectsAdmin = async (_: Request, res: Response) => {
  const projects = await projectService.getAllProjectsAdminProjectPart()
  const openPositionsCount = await projectService.getAllProjectsAdminCountPart()

  const result = projectUtils.projectAdminCombine(projects, openPositionsCount)

  res.status(StatusCodes.OK).json(result)
}

const getAllProjectNotes = async (_: Request, res: Response) => {
  const projectNotes = await projectService.getAllProjectNotes()
  res.status(StatusCodes.OK).json(projectNotes)
}

const getProjectById = async (req: Request, res: Response) => {
  const { projectId } = req.params as z.infer<
    typeof projectValidator.getProjectByIdValidator
  >["params"]

  const project = await projectService.getProjectById({ id: projectId })

  res.status(StatusCodes.OK).json(projectUtils.projectResponseMap(project))
}

const getProjectNotesById = async (req: Request, res: Response) => {
  const { projectId } = req.params as z.infer<
    typeof projectValidator.getProjectByIdValidator
  >["params"]

  const projectNotes = await projectService.getProjectNotesByProjectId({
    projectId,
  })

  res.status(StatusCodes.OK).json(projectNotes)
}

const getProjectsByUserId = async (req: Request, res: Response) => {
  const { userId } = req.params as z.infer<
    typeof projectValidator.getProjectByUserIdValidator
  >["params"]
  const { status } = req.query as z.infer<
    typeof projectValidator.getProjectByUserIdValidator
  >["query"]
  const projects = await projectService.getProjectByUserId({ userId }, status)
  const mappedProjects = projects.map(userProjectsUtils.userProjectResponseMap)

  res.status(StatusCodes.OK).json(mappedProjects)
}

const getProjectNotesCurrentWeek = async (_: Request, res: Response) => {
  const projectNotes = await projectService.getProjectNotesCurrentWeek()
  res.status(StatusCodes.OK).json(projectNotes)
}
//get open position count
const getCountOfOpenPositions = async (_req: Request, res: Response) => {
  const positions = await projectService.getCountOffOpenPositions()
  const totalPositionCount = positions.totalPositions
  //for loop turns the object containing the numbers into a single int
  let countOfTotalPositions = 0
  for (const count of totalPositionCount) {
    countOfTotalPositions = countOfTotalPositions + count.count
  }

  res
    .status(StatusCodes.OK)
    .json({ count: countOfTotalPositions - positions.countOfFilledPositions })
}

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

const createProjectNoteById = async (req: Request, res: Response) => {
  const { projectId } = req.params as z.infer<
    typeof projectValidator.addNoteOnProjectValidator
  >["params"]

  const body = req.body as z.infer<
    typeof projectValidator.addNoteOnProjectValidator
  >["body"]

  await projectService.createProjectNotes({ projectId, note: body.note })

  res.sendStatus(StatusCodes.CREATED)
}

const updateProjectNotesByNoteId = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof projectValidator.updateProjectNotesValidator
  >["body"]

  const { noteId } = req.params as z.infer<
    typeof projectValidator.updateProjectNotesValidator
  >["params"]

  await projectService.updateProjectNotes({ noteId }, body)

  res.sendStatus(StatusCodes.NO_CONTENT)
}

const addStudentToProjectByPhaseId = async (req: Request, res: Response) => {
  const { projectPhaseId } = req.params as z.infer<
    typeof projectValidator.addStudentToProjectValidator
  >["params"]

  const { userId, roleId } = req.body as z.infer<
    typeof projectValidator.addStudentToProjectValidator
  >["body"]

  await projectService.addStudentToProject({ projectPhaseId, userId, roleId })

  res.sendStatus(StatusCodes.CREATED)
}

const startNewPhaseById = async (req: Request, res: Response) => {
  const { projectId } = req.params as z.infer<
    typeof projectValidator.projectIdValidator
  >["params"]

  await projectService.startNewPhase({ id: projectId })
  res.sendStatus(StatusCodes.NO_CONTENT)
}

const endProjectById = async (req: Request, res: Response) => {
  const { projectId } = req.params as z.infer<
    typeof projectValidator.projectIdValidator
  >["params"]

  await projectService.endProject({ id: projectId })

  res.sendStatus(StatusCodes.NO_CONTENT)
}

const updateProjectById = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof projectValidator.updateProjectValidator
  >["body"]

  const { projectId } = req.params as z.infer<
    typeof projectValidator.updateProjectValidator
  >["params"]

  await projectService.updateProject({ id: projectId }, body)

  res.sendStatus(StatusCodes.NO_CONTENT)
}

const removeStudentFromProjectByPhaseId = async (
  req: Request,
  res: Response
) => {
  const { projectPhaseId } = req.params as z.infer<
    typeof projectValidator.addStudentToProjectValidator
  >["params"]

  const { userId } = req.body as z.infer<
    typeof projectValidator.addStudentToProjectValidator
  >["body"]

  await projectService.removeStudentFromProject({ projectPhaseId, userId })

  res.sendStatus(StatusCodes.NO_CONTENT)
}

const deleteProjectById = async (req: Request, res: Response) => {
  const { projectId } = req.params as z.infer<
    typeof projectValidator.getProjectByIdValidator
  >["params"]

  await projectService.deleteProject({ id: projectId })

  res.sendStatus(StatusCodes.NO_CONTENT)
}

const deleteProjectNoteByNoteId = async (req: Request, res: Response) => {
  const { noteId } = req.params as z.infer<
    typeof projectValidator.deleteProjectNotesValidator
  >["params"]

  await projectService.deleteProjectNote({ noteId: noteId })

  res.sendStatus(StatusCodes.NO_CONTENT)
}

export const projectController = {
  getAllProjects,
  getAllProjectsAdmin,
  getAllProjectNotes,
  getProjectById,
  getProjectNotesById,
  getProjectsByUserId,
  getProjectNotesCurrentWeek,
  createProject,
  createProjectNoteById,
  updateProjectNotesByNoteId,
  addStudentToProjectByPhaseId,
  startNewPhaseById,
  endProjectById,
  updateProjectById,
  removeStudentFromProjectByPhaseId,
  deleteProjectById,
  deleteProjectNoteByNoteId,
  getCountOfOpenPositions,
}
