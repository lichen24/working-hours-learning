import { Request, Response } from "express"
import { StatusCodes } from "http-status-codes"
import { z } from "zod"
import { RequestError } from "../../utils/errors"
import { applicationService } from "./application.service"
import { applicationValidator } from "./application.validator"

// Function to get application by it's ID as PM or higher permissions
// Takes application's ID from URL parameters
const getApplication = async (req: Request, res: Response) => {
  const { id } = req.params as z.infer<
    typeof applicationValidator.getApplicationValidator
  >["params"]

  const application = await applicationService.getApplicationById({
    id,
  })

  res.status(StatusCodes.OK).json(application)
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

export const applicationController = {
  createApplication,
  getApplication,
}
