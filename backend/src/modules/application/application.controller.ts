import { Privilege } from "@prisma/client"
import type { Request, Response } from "express"
import { StatusCodes } from "http-status-codes"
import type { z } from "zod"
import { RequestError } from "../../utils/errors"
import { permissionMap } from "../../utils/permission"
import { projectService } from "../project/project.service"
import { userService } from "../user/user.service"
import { applicationService } from "./application.service"
import type { applicationValidator } from "./application.validator"

const getAllApplications = async (req: Request, res: Response) => {
  const query = req.query as z.infer<
    typeof applicationValidator.getAllApplicationsValidator
  >["query"]

  const applications = await applicationService.getAllApplications(query)
  res.status(StatusCodes.OK).json(applications)
}

const getAllOpenApplications = async (_: Request, res: Response) => {
  const getOpenApplications = await applicationService.getOpenApplications()
  res.status(StatusCodes.OK).json(getOpenApplications)
}

const getCountOfOpenApplications = async (_req: Request, res: Response) => {
  const getCountOfOpenApplications =
    await applicationService.getCountOfOpenApplications()
  res.status(StatusCodes.OK).json({ count: getCountOfOpenApplications })
}

const rejectAllOpenApplications = async (_req: Request, res: Response) => {
  await applicationService.rejectOpenApplications()
  res.sendStatus(StatusCodes.NO_CONTENT)
}

// Function to get all applications by user's ID
const getApplicationsByUserId = async (req: Request, res: Response) => {
  const { userId } = req.params as z.infer<
    typeof applicationValidator.getApplicationsByUserIdValidator
  >["params"]

  const { status } = req.query as z.infer<
    typeof applicationValidator.getApplicationsByUserIdValidator
  >["query"]

  // Only SM's and above are permitted to get other user's applications
  if (
    !permissionMap[Privilege.SM].includes(req.user!.privilege) &&
    userId !== req.user?.userId
  ) {
    throw new RequestError(StatusCodes.FORBIDDEN, "Insufficient permissions")
  }

  const applications = await applicationService.getApplicationsByUserId({
    applicantId: userId,
    status,
  })

  res.status(StatusCodes.OK).json(applications)
}

const getApplicationById = async (req: Request, res: Response) => {
  const { applicationId } = req.params as z.infer<
    typeof applicationValidator.getApplicationValidator
  >["params"]

  const application = await applicationService.getApplicationById({
    id: applicationId,
  })

  // Only SM's and above are permitted to get other user's applications
  if (
    !permissionMap[Privilege.SM].includes(req.user!.privilege) &&
    application.applicant.id !== req.user?.userId
  ) {
    throw new RequestError(StatusCodes.FORBIDDEN, "Insufficient permissions")
  }

  res.status(StatusCodes.OK).json(application)
}

const getApplicationsByProjectId = async (req: Request, res: Response) => {
  const { projectId } = req.params as z.infer<
    typeof applicationValidator.getApplicationsByProjectIdValidator
  >["params"]

  // If permission is SM, check that he is active in current project.
  if (req.user?.privilege === Privilege.SM) {
    const managerPosition =
      await applicationService.getUserManagerPositionInProject(
        { id: projectId },
        { userId: req.user?.userId }
      )
    if (!managerPosition) {
      res.status(StatusCodes.OK).json(null)
      return
    }
  }

  const applications = await applicationService.getApplicationsByProjectId({
    id: projectId,
  })

  res.status(StatusCodes.OK).json(applications)
}

const getOpenPosition = async (req: Request, res: Response) => {
  const { openPositionId } = req.params as z.infer<
    typeof applicationValidator.getOpenPositionValidator
  >["params"]

  const openPosition = await applicationService.getOpenPositionById({
    id: openPositionId,
  })

  res.status(StatusCodes.OK).json(openPosition)
}

const getCountOfOpenPositionsOnProject = async (
  req: Request,
  res: Response
) => {
  const { projectId } = req.params as z.infer<
    typeof applicationValidator.getApplicationsByProjectIdValidator
  >["params"]

  const count = await applicationService.getOpenPositionsOnProjectCount({
    id: projectId,
  })

  res.status(StatusCodes.OK).json(count)
}

const createApplication = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof applicationValidator.createApplicationValidator
  >["body"]

  const userInformation = await userService.getUser({ id: req.user!.userId })

  if (!userInformation.user?.studentProfile) {
    throw new RequestError(
      StatusCodes.BAD_REQUEST,
      "User must have student profile to apply for projects"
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

const updateApplicationById = async (req: Request, res: Response) => {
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

  res.sendStatus(StatusCodes.NO_CONTENT)
}

const acceptApplication = async (req: Request, res: Response) => {
  const { applicationId } = req.params as z.infer<
    typeof applicationValidator.acceptApplicationValidator
  >["params"]

  const application = await applicationService.updateApplicationStatus({
    id: applicationId,
    status: "ACCEPTED",
  })

  const phaseId = await projectService.getLatestProjectPhase()

  const { applicant } = await applicationService.getApplicationById({
    id: applicationId,
  })

  await projectService.addStudentToProject([
    {
      userId: applicant.id,
      projectId: application.projectId,
      projectMemberRoles: {
        createMany: { data: { roleId: application.roleId } },
      },
    },
  ])

  res.sendStatus(StatusCodes.NO_CONTENT)
}
const rejectApplication = async (req: Request, res: Response) => {
  const { applicationId } = req.params as z.infer<
    typeof applicationValidator.getApplicationValidator
  >["params"]

  await applicationService.updateApplicationStatus({
    id: applicationId,
    status: "REJECTED",
  })

  res.sendStatus(StatusCodes.OK)
}

const deleteApplicationById = async (req: Request, res: Response) => {
  const { applicationId } = req.params as z.infer<
    typeof applicationValidator.getApplicationValidator
  >["params"]

  const application = await applicationService.getApplicationById({
    id: applicationId,
  })

  if (application.applicant.id !== req.user?.userId) {
    throw new RequestError(StatusCodes.FORBIDDEN, "Insufficient permissions")
  }

  await applicationService.deleteApplicationById({ id: applicationId })

  res.sendStatus(StatusCodes.NO_CONTENT)
}

export const applicationController = {
  getAllApplications,
  getAllOpenApplications,
  getCountOfOpenApplications,
  rejectAllOpenApplications,
  getApplicationsByUserId,
  getApplicationById,
  getApplicationsByProjectId,
  getOpenPosition,
  getCountOfOpenPositionsOnProject,
  createApplication,
  acceptApplication,
  rejectApplication,
  updateApplicationById,
  deleteApplicationById,
}
