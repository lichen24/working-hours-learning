import { Request, Response } from "express"
import { StatusCodes } from "http-status-codes"
import { z } from "zod"
import { LangCode, projectService } from "./project.service"
import { projectValidator } from "./project.validator"

// Get all projects
const getAllProjects = async (req: Request, res: Response) => {
  const { status } = req.query as z.infer<
    typeof projectValidator.getAllProjectsValidator
  >["query"]
  const projects = await projectService.getAllProjects(status)
  res.json(projects)
}

// Get project by ID
const getProjectById = async (
  req: Request<{ projectId: string }>,
  res: Response
) => {
  const project = await projectService.getProjectById({
    id: req.params.projectId,
  })
  res.json(project)
}

// Create a new project
const createProject = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof projectValidator.createProjectValidator
  >["body"]

  const {
    name,
    description,
    scope,
    managerId,
    ownerId,
    status,
    startDate,
    endDate,
    languages,
    isUnderNDA,
  } = body

  await projectService.createProject(
    name,
    description,
    scope,
    managerId ?? undefined,
    ownerId,
    status,
    startDate,
    endDate,
    languages as LangCode[],
    isUnderNDA
  )

  res.sendStatus(StatusCodes.OK)
}

export const projectController = {
  getAllProjects,
  getProjectById,
  createProject,
}
