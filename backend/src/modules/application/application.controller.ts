import { Request, Response } from "express"
import { StatusCodes } from "http-status-codes"
import { z } from "zod"
import { applicationService } from "./application.service"
import { applicationValidator } from "./application.validator"
import { RequestError } from "../../utils/errors"

/**
 * Function to create new application to project
 *
 * Responds with CREATED(201)
 */
const createApplication = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof applicationValidator.createApplicationValidation
  >["body"]

  const userId = req.user!.userId

  const positionsOpen = await applicationService.getProjectPositionsOpenCount(
    body.openPositionId
  )

  if (positionsOpen === 0) {
    throw new RequestError(
      StatusCodes.BAD_REQUEST,
      "There are no open positions for this role!"
    )
  }

  const openPositionOnProject = await applicationService.getOpenPositionById(
    body.openPositionId
  )

  const data = {
    body: body.body,
    priority: body.priority,
    projectId: openPositionOnProject.projectId,
    applicantId: userId,
    roleId: openPositionOnProject.roleId,
  }

  await applicationService.createApplication(data)

  res.sendStatus(StatusCodes.CREATED)
}

/**
 * Function to get application by it's ID as PM or higher permissions
 * Takes application's ID from URL parameters
 *
 * Responds with OK(200) and a json object of the application
 */
const getApplication = async (req: Request, res: Response) => {
  const { applicationId } = req.params as z.infer<
    typeof applicationValidator.getApplicationValidation
  >["params"]

  const application = await applicationService.getApplicationById(applicationId)

  res.status(StatusCodes.OK).json(application)
}

export const applicationController = {
  createApplication,
  getApplication,
}
