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

// Function to get all project notes
const getAllProjectNotes = async (_req: Request, res: Response) => {
  const projectNotes = await projectService.getAllProjectNotes()
  res.status(StatusCodes.OK).json(projectNotes)
}

// Get project by ID
const getProjectById = async (req: Request, res: Response) => {
  const { projectId } = req.params as z.infer<
    typeof projectValidator.getProjectByIdValidator
  >["params"]

  const project = await projectService.getProjectById({ id: projectId })
  res.status(StatusCodes.OK).json(projectUtils.projectResponseMap(project))
}

// Get project notes by project ID
const getProjectNotesByProjectId = async (req: Request, res: Response) => {
  const { projectId } = req.params as z.infer<
    typeof projectValidator.getProjectByIdValidator
  >["params"]

  const projectNotes = await projectService.getProjectNotesByProjectId({
    projectId,
  })
  res.status(StatusCodes.OK).json(projectNotes)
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

// Function to get all current weeks project notes
const getProjectNotesCurrentWeek = async (_req: Request, res: Response) => {
  const projectNotes = await projectService.getProjectNotesCurrentWeek()
  res.status(StatusCodes.OK).json(projectNotes)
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

//Create a project note
const createProjectNotes = async (req: Request, res: Response) => {
  const { projectId } = req.params as z.infer<
    typeof projectValidator.addNotesOnProjectValidator
  >["params"]

  const body = req.body as z.infer<
    typeof projectValidator.addNotesOnProjectValidator
  >["body"]

  await projectService.createProjectNotes({ projectId, note: body.note })
  res.sendStatus(StatusCodes.CREATED)
}

// Update project notes by noteId
const updateProjectNotes = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof projectValidator.updateProjectNotesValidator
  >["body"]

  const { noteId } = req.params as z.infer<
    typeof projectValidator.updateProjectNotesValidator
  >["params"]

  await projectService.updateProjectNotes({ noteId }, body)

  res.sendStatus(StatusCodes.OK)
}

// Function to add student to project
const addStudentOnProject = async (req: Request, res: Response) => {
  const { projectPhaseId } = req.params as z.infer<
    typeof projectValidator.addStudentOnProjectValidator
  >["params"]

  const { userId } = req.body as z.infer<
    typeof projectValidator.addStudentOnProjectValidator
  >["body"]

  await projectService.addStudentOnProject({ projectPhaseId, userId })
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

// Function to remove student from project
const removeStudentFromProject = async (req: Request, res: Response) => {
  const { projectPhaseId } = req.params as z.infer<
    typeof projectValidator.addStudentOnProjectValidator
  >["params"]

  const { userId } = req.body as z.infer<
    typeof projectValidator.addStudentOnProjectValidator
  >["body"]

  await projectService.removeStudentFromProject({ projectPhaseId, userId })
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

// Deletes an existing project note by it's ID
const deleteProjectNote = async (req: Request, res: Response) => {
  const { noteId } = req.params as z.infer<
    typeof projectValidator.deleteProjectNotesValidator
  >["params"]

  await projectService.deleteProjectNote({ noteId: noteId })

  res.sendStatus(StatusCodes.OK)
}

export const projectController = {
  getAllProjects,
  getAllProjectNotes,
  getProjectById,
  getProjectNotesByProjectId,
  getProjectsByUserId,
  getProjectHistoryByUserId,
  getProjectNotesCurrentWeek,
  createProject,
  createProjectNotes,
  updateProjectNotes,
  addStudentOnProject,
  startNewPhase,
  updateProjectById,
  removeStudentFromProject,
  deleteProjectById,
  deleteProjectNote,
}
