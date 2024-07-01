import { Request, Response } from "express"
import { StatusCodes } from "http-status-codes"
import { z } from "zod"
import { Privilege } from "@prisma/client"
import { RequestError } from "../../utils/errors"
import userService from "../users/user.service"
import { applicationService } from "./application.service"
import { applicationValidator } from "./application.validator"

const createApplication = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof applicationValidator.createApplicationValidation
  >["body"]

  const userId = req.user!.userId

  await applicationService.getProjectPositionsOpenCount(body.openPositionId)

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

const getApplication = async (req: Request, res: Response) => {
  const query = req.params as z.infer<
    typeof applicationValidator.getApplicationValidation
  >["params"]
  const user = await userService.get({ id: req.user!.userId })

  if (!user) {
    throw new RequestError(StatusCodes.BAD_REQUEST, "User not found.")
  }

  if (user.privilege === Privilege.STUDENT) {
    throw new RequestError(
      StatusCodes.FORBIDDEN,
      "You do not have the privilege required to use this action."
    )
  }

  const results = await applicationService.getApplicationById(
    query.applicationId
  )

  res.json(results)
}

export const applicationController = {
  createApplication,
  getApplication,
}
