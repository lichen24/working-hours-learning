import { Privilege } from "@prisma/client"
import { Request, Response } from "express"
import { StatusCodes } from "http-status-codes"
import sharp from "sharp"
import { v4 as uuid } from "uuid"
import { z } from "zod"
import { RequestError } from "../../utils/errors"
import { fileTypeFromBuffer } from "../../utils/fileType"
import { writeImageBuffer } from "../../utils/image"
import userService from "../users/user.service"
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
  const user = await userService.get({ id: req.user!.userId })

  // Check user privileges
  if (user.privilege != Privilege.ADMIN) {
    throw new RequestError(
      StatusCodes.FORBIDDEN,
      "You do not have the permission to create projects."
    )
  }

  const {
    name,
    description,
    scope,
    managerId,
    ownerId,
    status,
    start,
    end,
    languages,
    isUnderNDA,
  } = body

  const startDate = new Date(start)
  const endDate = new Date(end)

  if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
    throw new RequestError(StatusCodes.BAD_REQUEST, "Invalid date format")
  }

  const logoBuffer: Buffer | undefined = body.logo
  const logoId = uuid()
  let modifiedLogoBuffer

  if (logoBuffer) {
    const fileType = fileTypeFromBuffer(logoBuffer)

    if (fileType != "png" && fileType != "jpg") {
      throw new RequestError(
        StatusCodes.UNSUPPORTED_MEDIA_TYPE,
        "Unsupported logo file type."
      )
    }

    modifiedLogoBuffer = await sharp(logoBuffer)
      .resize(256, 256)
      .webp()
      .toBuffer()
  }

  const projectId = await projectService.createProject(
    name,
    description,
    scope,
    managerId ?? undefined,
    ownerId,
    status,
    startDate,
    endDate,
    languages as LangCode[],
    isUnderNDA,
    logoId
  )

  if (modifiedLogoBuffer && logoId) {
    try {
      await writeImageBuffer(modifiedLogoBuffer, logoId)
    } catch (err) {
      await projectService.deleteProject({ id: projectId })

      throw new RequestError(
        StatusCodes.INTERNAL_SERVER_ERROR,
        "An unknown error occurred when uploading project logo."
      )
    }
  }

  res.sendStatus(StatusCodes.OK)
}

export const projectController = {
  getAllProjects,
  getProjectById,
  createProject,
}
