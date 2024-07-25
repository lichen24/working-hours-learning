import { Request, Response } from "express"
import { StatusCodes } from "http-status-codes"
import { z } from "zod"
import { RequestError } from "../../utils/errors"
import { applicationService } from "./application.service"
import { applicationValidator } from "./application.validator"

// Function to get all applications
const getAllApplications = async (req: Request, res: Response) => {
  const applications = await applicationService.getAllApplications()
  res.status(StatusCodes.OK).json(applications)
}

// Function to get all applications by user's ID
const getApplicationsByUserId = async (req: Request, res: Response) => {
  const { userId } = req.params as z.infer<
    typeof applicationValidator.getApplicationsByUserIdValidator
  >["params"]

  const { status } = req.query as z.infer<
    typeof applicationValidator.getApplicationsByUserIdValidator
  >["query"]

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

  res.status(StatusCodes.OK).json(application)
}

// Function to get applications by project's ID
// Takes project's ID from URL parameters
const getApplicationsByProjectId = async (req: Request, res: Response) => {
  const { projectId } = req.params as z.infer<
    typeof applicationValidator.getApplicationByProjectId
  >["params"]

  const applications = await applicationService.getApplicationsByProjectId({
    projectId,
  })

  res.status(StatusCodes.OK).json(applications)
}

// Function to create new application to project
const createApplication = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof applicationValidator.createApplicationValidator
  >["body"]

  const positionsOpen = await applicationService.getProjectPositionsOpenCount({
    id: body.openPositionId,
  })

  if (positionsOpen === 0) {
    throw new RequestError(
      StatusCodes.BAD_REQUEST,
      "There are no open positions for this role!"
    )
  }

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

  await applicationService.updateApplicationById({ id: applicationId }, body)
  res.sendStatus(StatusCodes.OK)
}

// Delete application by its ID
// Takes application's ID from URL parameters
const deleteApplication = async (req: Request, res: Response) => {
  const { applicationId } = req.params as z.infer<
    typeof applicationValidator.getApplicationValidator
  >["params"]

  await applicationService.deleteApplicationById({ id: applicationId })
  res.sendStatus(StatusCodes.OK)
}

export const applicationController = {
  getAllApplications,
  getApplicationsByUserId,
  getApplication,
  getApplicationsByProjectId,
  createApplication,
  updateApplication,
  deleteApplication,
}
