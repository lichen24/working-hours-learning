import { Privilege } from "@prisma/client"
import { Request, Response } from "express"
import { StatusCodes } from "http-status-codes"
import { z } from "zod"
import { RequestError } from "../../utils/errors"
import { permissionMap } from "../../utils/permission"
import { applicationService } from "./application.service"
import { applicationValidator } from "./application.validator"

// Function to get all applications
const getAllApplications = async (_req: Request, res: Response) => {
  const applications = await applicationService.getAllApplications()
  res.status(StatusCodes.OK).json(applications)
}

//Function to get all open applications
const getAllOpenApplications = async (_req: Request, res: Response) => {
  const getOpenApplications = await applicationService.getOpenApplications()
  res.status(StatusCodes.OK).json(getOpenApplications)
}

//Function to get count of open applications
const getCountOfOpenApplications = async (req: Request, res: Response) => {
    const getCountOfOpenApplications = await applicationService.getCountOfOpenApplications();
    res.status(StatusCodes.OK).json({ getCountOfOpenApplications });
}

// Function to get all applications by user's ID
const getApplicationsByUserId = async (req: Request, res: Response) => {
  const { userId } = req.params as z.infer<
    typeof applicationValidator.getApplicationsByUserIdValidator
  >["params"]

  const { status } = req.query as z.infer<
    typeof applicationValidator.getApplicationsByUserIdValidator
  >["query"]

  if (
    userId !== req.user?.userId &&
    !permissionMap[Privilege.PM].includes(req.user!.privilege)
  ) {
    throw new RequestError(StatusCodes.FORBIDDEN, " Not allowed")
  }
  const applications = await applicationService.getApplicationsByUserId({
    applicantId: userId,
    status,
  })

  res.status(StatusCodes.OK).json(applications)
}

// Function to get application by its ID
// Takes application's ID from URL parameters
const getApplication = async (req: Request, res: Response) => {
  const { applicationId } = req.params as z.infer<
    typeof applicationValidator.getApplicationValidator
  >["params"]

  const application = await applicationService.getApplicationById({
    id: applicationId,
  })
  if (
    application.applicant.id !== req.user?.userId &&
    !permissionMap[Privilege.PM].includes(req.user!.privilege)
  ) {
    throw new RequestError(
      StatusCodes.FORBIDDEN,
      "You must be the creator, manager or admin!"
    )
  }
  res.status(StatusCodes.OK).json(application)
}

// Function to get applications by project's ID
// Takes project's ID from URL parameters
const getApplicationsByProjectId = async (req: Request, res: Response) => {
  const { projectId } = req.params as z.infer<
    typeof applicationValidator.getApplicationByProjectIdValidator
  >["params"]

  const applications = await applicationService.getApplicationsByProjectId({
    id: projectId,
  })
  res.status(StatusCodes.OK).json(applications)
}

// Get a single open position data
const getOpenPosition = async (req: Request, res: Response) => {
  const { openPositionId } = req.params as z.infer<
    typeof applicationValidator.getOpenPositionValidator
  >["params"]

  const openPosition = await applicationService.getOpenPositionById({
    id: openPositionId,
  })

  res.status(StatusCodes.OK).json(openPosition)
}

// Function to get count of open positions in a project
const getOpenPositionsOnProjectCount = async (req: Request, res: Response) => {
  const { projectId } = req.params as z.infer<
    typeof applicationValidator.getApplicationByProjectIdValidator
  >["params"]

  const count = await applicationService.getOpenPositionsOnProjectCount({
    id: projectId,
  })
  res.status(StatusCodes.OK).json(count)
}

// Function to create new application to project
const createApplication = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof applicationValidator.createApplicationValidator
  >["body"]

  const openPositionOnProject = await applicationService.getOpenPositionById({
    id: body.openPositionId,
  })

  const data = {
    body: body.body,
    priority: body.priority,
    projectId: openPositionOnProject.projectId,
    applicantId: req.user!.userId,
    roleId: openPositionOnProject.roleId,
  }

  await applicationService.createApplication(data)

  res.sendStatus(StatusCodes.CREATED)
}

// Function to update application by its ID
// Takes application's ID from URL parameters
const updateApplication = async (req: Request, res: Response) => {
  const { applicationId } = req.params as z.infer<
    typeof applicationValidator.updateApplicationValidator
  >["params"]
  const body = req.body as z.infer<
    typeof applicationValidator.updateApplicationValidator
  >["body"]

  await applicationService.getApplicationById({
    id: applicationId,
  })

  await applicationService.updateApplicationById({ id: applicationId }, body)
  res.sendStatus(StatusCodes.OK)
}

// Delete application by its ID
// Takes application's ID from URL parameters
const deleteApplication = async (req: Request, res: Response) => {
  const { applicationId } = req.params as z.infer<
    typeof applicationValidator.getApplicationValidator
  >["params"]

  const application = await applicationService.getApplicationById({
    id: applicationId,
  })

  if (application.applicant.id !== req.user?.userId) {
    throw new RequestError(
      StatusCodes.FORBIDDEN,
      "You must be the creator, manager or admin!"
    )
  }

  await applicationService.deleteApplicationById({ id: applicationId })
  res.sendStatus(StatusCodes.OK)
}

export const applicationController = {
  getAllApplications,
  getAllOpenApplications,
  getCountOfOpenApplications,
  getApplicationsByUserId,
  getApplication,
  getApplicationsByProjectId,
  getOpenPosition,
  getOpenPositionsOnProjectCount,
  createApplication,
  updateApplication,
  deleteApplication,
}
