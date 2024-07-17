import { Prisma } from "@prisma/client"
import { StatusCodes } from "http-status-codes"
import client from "../../db/prisma"
import { RequestError } from "../../utils/errors"
import { courseService } from "../course/course.service"

// Function to get all applications
const getAllApplications = async () => {
  const applications = await client.applicationsOnProject.findMany()
  return applications
}

// Function to get application by it's ID
const getApplicationById = async (
  unique: Prisma.ApplicationsOnProjectWhereUniqueInput
) => {
  const application = await client.applicationsOnProject.findUnique({
    where: unique,
    include: {
      applicant: {
        select: {
          id: true,
          firstName: true,
          lastName: true,
          email: true,
          studentProfile: true,
        },
      },
      project: {
        select: {
          id: true,
          name: true,
        },
      },
      role: {
        select: {
          id: true,
          name: true,
        },
      },
    },
  })

  if (!application) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      "Application with that ID not found!"
    )
  }

  return application
}

// Function to get applications by project's ID
const getApplicationsByProjectId = async (
  input: Prisma.ApplicationsOnProjectWhereInput
) => {
  const applications = await client.applicationsOnProject.findMany({
    where: input,
    include: {
      applicant: {
        select: {
          firstName: true,
          lastName: true,
          email: true,
          studentProfile: true,
        },
      },
      project: {
        select: {
          name: true,
        },
      },
      role: {
        select: {
          name: true,
        },
      },
    },
  })

  return applications
}

// Function to get the count of open positions in a project for a specific role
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
  console.log(openPositionsOnProject)
  if (!openPositionsOnProject) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Open position not found.")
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
  input: Prisma.ApplicationsOnProjectUpdateInput
) => {
  const existingApplication = await client.applicationsOnProject.findUnique({
    where: unique,
  })

  if (!existingApplication) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      "Application with that ID not found!"
    )
  }

  await client.applicationsOnProject.update({
    where: unique,
    data: input,
  })
}

// Function to delete an application by its ID
const deleteApplicationById = async (
  unique: Prisma.ApplicationsOnProjectWhereUniqueInput
) => {
  const existingApplication = await client.applicationsOnProject.findUnique({
    where: unique,
  })

  if (!existingApplication) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      "Application with that ID not found!"
    )
  }

  await client.applicationsOnProject.delete({
    where: unique,
  })
}

export const applicationService = {
  getAllApplications,
  getApplicationById,
  getApplicationsByProjectId,
  getProjectPositionsOpenCount,
  getOpenPositionById,
  createApplication,
  updateApplicationById,
  deleteApplicationById,
}
