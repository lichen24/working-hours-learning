import { Prisma } from "@prisma/client"
import { StatusCodes } from "http-status-codes"
import { client } from "../../db/prisma"
import { RequestError } from "../../utils/errors"
import { applicationUtils } from "./application.utils"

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

//Function to get all open applications
const getOpenApplications = async () => {
  const getOpenApplications = await client.applicationsOnProject.findMany({
    where: { status: "OPEN" },
  })
  return getOpenApplications
}

//Function to get count of open applications
const getCountOfOpenApplications = async () => {
  const count = await client.applicationsOnProject.count({
    where: { status: "OPEN" },
  })
  return count
}

// Function to get all applications by user's ID
const getApplicationsByUserId = async (
  input: Prisma.ApplicationsOnProjectWhereInput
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

  return applications
}

// Function to get application by it's ID
const getApplicationById = async (
  unique: Prisma.ApplicationsOnProjectWhereUniqueInput
) => {
  const application = await client.applicationsOnProject.findUnique({
    where: unique,
    select: applicationUtils.applicationSelectInput,
  })

  if (!application) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Application not found!")
  }

  return application
}

// Function to get applications by project's ID
const getApplicationsByProjectId = async (
  projectUniqueInput: Prisma.ProjectWhereUniqueInput
) => {
  const applications = await client.applicationsOnProject.findMany({
    where: {
      project: projectUniqueInput,
    },
    select: applicationUtils.applicationSelectInput,
  })

  if (!applications.length) {
    throw new RequestError(StatusCodes.NOT_FOUND, "No applications found!")
  }

  return applications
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

// Function to get the count of open positions on a project
const getOpenPositionsOnProjectCount = async (
  input: Prisma.ProjectWhereUniqueInput
) => {
  await client.project.findUniqueOrThrow({
    where: { id: input.id },
  })

  const openPositions = await client.openPositionsOnProject.groupBy({
    by: ["roleId"],
    where: { projectId: input.id },
    _sum: { count: true },
  })

  const filledPositions = await client.projectMemberPosition.findMany({
    where: {
      projectPhase: { projectId: input.id },
      leftAt: null,
    },
    include: {
      roles: true,
    },
  })

  const filledPositionsMap = filledPositions.reduce(
    (acc, pos) => {
      pos.roles.forEach((role) => {
        acc[role.roleId] = (acc[role.roleId] || 0) + 1
      })
      return acc
    },
    {} as Record<string, number>
  )

  const openPositionsCount: Record<string, number> = {}
  openPositions.forEach((pos) => {
    const openPositionKey = pos.roleId
    const totalOpen = pos._sum.count ?? 0
    const filled = filledPositionsMap[pos.roleId] ?? 0
    openPositionsCount[openPositionKey] = Math.max(totalOpen - filled, 0)
  })
  return openPositionsCount
}

// Function to create a new application
const createApplication = async (
  input: Prisma.ApplicationsOnProjectUncheckedCreateInput
) => {
  const checkExistingApplicationPriority =
    await client.applicationsOnProject.findMany({
      where: {
        priority: input.priority,
        applicantId: input.applicantId,
        status: "OPEN",
      },
    })

  if (checkExistingApplicationPriority.length) {
    throw new RequestError(
      StatusCodes.BAD_REQUEST,
      "You already have a application with that priority or you have applied for that role!"
    )
  }

  const checkExistingApplicationForRole =
    await client.applicationsOnProject.findMany({
      where: {
        applicantId: input.applicantId,
        roleId: input.roleId,
        status: "OPEN",
      },
    })

  if (checkExistingApplicationForRole.length) {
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
  input: Pick<Prisma.ApplicationsOnProjectCreateInput, "priority" | "body">
) => {
  const existingApplication =
    await client.applicationsOnProject.findUniqueOrThrow({
      where: unique,
    })

  const existingApplications = await client.applicationsOnProject.findMany({
    where: {
      applicantId: existingApplication.applicantId,
      status: "OPEN",
    },
    orderBy: { priority: "asc" },
  })

  if (!existingApplications) {
    throw new RequestError(StatusCodes.NOT_FOUND, "No open applications found!")
  }

  for (let i = 0; i < existingApplications.length; i++) {
    const application = existingApplications[i]

    if (application && application.priority === input.priority) {
      application.priority = existingApplication.priority
      break
    }
  }
  // Change the application that is edited in a list of all users all open applications
  for (let i = 0; i < existingApplications.length; i++) {
    const application = existingApplications[i]
    if (application && application.id === existingApplication.id) {
      application.priority = input.priority
      application.body = input.body
      await client.applicationsOnProject.update({
        where: { id: application.id },
        data: {
          priority: application.priority,
          body: application.body,
        },
      })
      break
    }
  }
}
// Function to delete an application by its ID
const deleteApplicationById = async (
  unique: Prisma.ApplicationsOnProjectWhereUniqueInput
) => {
  await client.applicationsOnProject.findUniqueOrThrow({
    where: unique,
  })

  await client.applicationsOnProject.delete({
    where: unique,
  })
}

export const applicationService = {
  getAllApplications,
  getOpenApplications,
  getCountOfOpenApplications,
  getApplicationsByUserId,
  getApplicationById,
  getApplicationsByProjectId,
  getOpenPositionById,
  getOpenPositionsOnProjectCount,
  createApplication,
  updateApplicationById,
  deleteApplicationById,
}
