import { Prisma } from "@prisma/client"
import { StatusCodes } from "http-status-codes"
import { client } from "../../db/prisma"
import { RequestError } from "../../utils/errors"
import { courseService } from "../course/course.service"
import { applicationUtils } from "./application.utils"
import { JWTPayload } from "../../utils/jwt"
import { permissionMap } from "../../utils/permission"
import { Privilege } from "@prisma/client"
import { projectService } from "../project/project.service"

// Function to get all applications
const getAllApplications = async () => {
  const applications = await client.applicationsOnProject.findMany({
    select: applicationUtils.applicationSelectInput,
  })

  if (!applications.length) {
    throw new RequestError(StatusCodes.NOT_FOUND, "No applications found!")
  }
  return applications
}

// Function to get all applications by user's ID
const getApplicationsByUserId = async (
  input: Prisma.ApplicationsOnProjectWhereInput,
  user: JWTPayload
) => {
  const applications = await client.applicationsOnProject.findMany({
    where: input,
    select: applicationUtils.applicationSelectInput,
  })

  if (!applications.length) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      "No applications found for user!"
    )
  }

  if (
    input.applicantId !== user.userId &&
    !permissionMap[Privilege.PM].includes(user.privilege)
  ) {
    throw new RequestError(
      StatusCodes.FORBIDDEN,
      "You must be the creator, manager or admin!"
    )
  }
  return applications
}

// Function to get application by it's ID
const getApplicationById = async (
  unique: Prisma.ApplicationsOnProjectWhereUniqueInput,
  user: JWTPayload
) => {
  const application = await client.applicationsOnProject.findUnique({
    where: unique,
    select: applicationUtils.applicationSelectInput,
  })

  if (!application) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Application not found!")
  }

  if (
    application.applicant.id !== user.userId &&
    !permissionMap[Privilege.PM].includes(user.privilege)
  ) {
    throw new RequestError(
      StatusCodes.FORBIDDEN,
      "You must be the creator, manager or admin!"
    )
  }

  return application
}

// Function to get applications by project's ID
const getApplicationsByProjectId = async (
  input: Prisma.ApplicationsOnProjectWhereInput,
  user: JWTPayload
) => {
  const applications = await client.applicationsOnProject.findMany({
    where: input,
    select: applicationUtils.applicationSelectInput,
  })

  const project = await projectService.getProjectById({
    id: applications[0].project.id,
  })

  const onProject = await client.projectMemberPosition.findMany({
    where: { userId: user.userId },
  })

  console.log(onProject, project)

  if (!applications.length) {
    throw new RequestError(StatusCodes.NOT_FOUND, "No applications found!")
  }

  return applications
}

// Function to get the count of open positions in a project for a specific role
// TODO: Need some refactoring as the counting does not work properly
// TODO: Show open positions as object? role: count and total: count?
const getProjectPositionsOpenCount = async (
  unique: Prisma.OpenPositionsOnProjectWhereUniqueInput
) => {
  const openPositionsOnProject = await client.openPositionsOnProject.findUnique(
    {
      where: unique,
      select: {
        projectId: true,
        count: true,
        roleId: true,
      },
    }
  )

  if (!openPositionsOnProject) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Open position not found!")
  }

  const latestPhase = await client.projectPhase.findFirst({
    where: {
      projectId: openPositionsOnProject.projectId,
    },
    select: {
      id: true,
    },
    orderBy: {
      phase: "desc",
    },
  })

  if (!latestPhase) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      "Project phase not found for the project."
    )
  }

  const positionUsed = await client.projectMemberPosition.count({
    where: {
      projectPhaseId: latestPhase.id,
      roles: { some: { roleId: openPositionsOnProject.roleId } },
    },
  })

  const totalOpenPositions = openPositionsOnProject.count
  let result = totalOpenPositions - positionUsed
  if (result < 0) result = 0

  return result
}

// Function to get open position by it's ID
const getOpenPositionById = async (
  unique: Prisma.OpenPositionsOnProjectWhereUniqueInput
) => {
  const openPositionOnProject = await client.openPositionsOnProject.findUnique({
    where: unique,
  })

  if (!openPositionOnProject) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Open position not found.")
  }

  return openPositionOnProject
}

// Function to create a new application
const createApplication = async (
  input: Prisma.ApplicationsOnProjectUncheckedCreateInput
) => {
  const isUserInActiveCourse = await courseService.isUserInActiveCourse({
    studentId: input.applicantId,
  })

  if (!isUserInActiveCourse) {
    throw new RequestError(
      StatusCodes.BAD_REQUEST,
      "You must be on a course to apply to projects!"
    )
  }

  const checkExistingApplicationPriority =
    await client.applicationsOnProject.findMany({
      where: { priority: input.priority, applicantId: input.applicantId },
    })

  if (checkExistingApplicationPriority.length > 0) {
    throw new RequestError(
      StatusCodes.BAD_REQUEST,
      "You already have a application with that priority or you have applied for that role!"
    )
  }

  const checkExistingApplicationForRole =
    await client.applicationsOnProject.findMany({
      where: { applicantId: input.applicantId, roleId: input.roleId },
    })

  if (checkExistingApplicationForRole.length > 0) {
    throw new RequestError(
      StatusCodes.BAD_REQUEST,
      "You have already applied for that position!"
    )
  }

  await client.applicationsOnProject.create({
    data: input,
  })
}

// Function to update an application by its ID
const updateApplicationById = async (
  unique: Prisma.ApplicationsOnProjectWhereUniqueInput,
  input: Prisma.ApplicationsOnProjectUpdateInput,
  user: JWTPayload
) => {
  const existingApplication = await client.applicationsOnProject.findUnique({
    where: unique,
  })

  if (!existingApplication) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Application not found!")
  }

  if (
    existingApplication.applicantId !== user.userId &&
    !permissionMap[Privilege.PM].includes(user.privilege)
  ) {
    throw new RequestError(
      StatusCodes.FORBIDDEN,
      "You must be the creator, manager or admin!"
    )
  }

  await client.applicationsOnProject.update({
    where: unique,
    data: input,
  })
}

// Function to delete an application by its ID
const deleteApplicationById = async (
  unique: Prisma.ApplicationsOnProjectWhereUniqueInput,
  user: string
) => {
  const existingApplication = await client.applicationsOnProject.findUnique({
    where: unique,
  })

  if (!existingApplication) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Application not found!")
  }

  if (existingApplication.applicantId !== user) {
    throw new RequestError(StatusCodes.UNAUTHORIZED, "You must be the creator!")
  }

  await client.applicationsOnProject.delete({
    where: unique,
  })
}

export const applicationService = {
  getAllApplications,
  getApplicationsByUserId,
  getApplicationById,
  getApplicationsByProjectId,
  getProjectPositionsOpenCount,
  getOpenPositionById,
  createApplication,
  updateApplicationById,
  deleteApplicationById,
}
