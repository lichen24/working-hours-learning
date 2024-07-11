import { Request, Response } from "express"
import { StatusCodes } from "http-status-codes"
import { z } from "zod"
import { RequestError } from "../../utils/errors"
import { applicationService } from "./application.service"
import { applicationValidator } from "./application.validator"

/**
 * Function to get application by it's ID as PM or higher permissions
 * Takes application's ID from URL parameters
 *
 * Responds with OK(200) and a json object of the application
 */
const getApplicationById = async (req: Request, res: Response) => {
  const { applicationId } = req.params as z.infer<
    typeof applicationValidator.getApplicationValidator
  >["params"]

  const application = await applicationService.getApplicationById({
    id: applicationId,
  })

  res.status(StatusCodes.OK).json(application)
}

/**
 * Function to create new application to project
 *
 * Responds with CREATED(201)
 */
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

/*
  Function to update application by its ID
  Takes application's ID from URL parameters

  Responds with OK(200)
*/
const updateApplicationById = async (req: Request, res: Response) => {
  const { applicationId } = req.params as z.infer<
    typeof applicationValidator.updateApplicationValidator
  >["params"]
  const body = req.body as z.infer<
    typeof applicationValidator.updateApplicationValidator
  >["body"]

  await applicationService.updateApplication({ id: applicationId }, body)

  res.sendStatus(StatusCodes.OK)
}

/*
  Function to delete application by its ID
  Takes ID from URL parameters

  Responds with OK(200)
*/
const deleteApplicationById = async (req: Request, res: Response) => {
  const { applicationId } = req.params as z.infer<
    typeof applicationValidator.getApplicationValidator
  >["params"]

  await applicationService.deleteApplication({ id: applicationId })

  res.sendStatus(StatusCodes.OK)
}

export const applicationController = {
  getApplicationById,
  createApplication,
  updateApplicationById,
  deleteApplicationById,
}
