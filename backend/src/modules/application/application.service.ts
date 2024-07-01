import { Prisma } from "@prisma/client"
import { StatusCodes } from "http-status-codes"
import client from "../../db/prisma"
import { RequestError } from "../../utils/errors"
import { courseService } from "../course/course.service"

const createApplication = async (
  input: Prisma.ApplicationsOnProjectUncheckedCreateInput
) => {
  const isUserInActiveCourse = await courseService.isUserInActiveCourse(
    input.applicantId
  )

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
      StatusCodes.UNAUTHORIZED,
      "You already have a application with that priority!"
    )
  }

  await client.applicationsOnProject.create({
    data: input,
  })
}

const getApplicationById = async (applicationId: string) => {
  return await client.applicationsOnProject.findUnique({
    where: { id: applicationId },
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
}

/**
 * Function to get the count of open positions in a project for a specific role
 */
async function getProjectPositionsOpenCount(
  openPositionId: string
): Promise<number> {
  const openPositionsOnProject = await client.openPositionsOnProject.findUnique(
    {
      where: { id: openPositionId },
      select: {
        count: true,
        projectId: true,
        roleId: true,
      },
    }
  )

  if (!openPositionsOnProject) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Open position not found.")
  }

  const positionUsed = await client.projectMemberPosition.count({
    where: {
      projectId: openPositionsOnProject.projectId,
      roles: { some: { roleId: openPositionsOnProject.roleId } },
    },
  })

  const totalOpenPositions = openPositionsOnProject.count
  let result = totalOpenPositions - positionUsed
  if (result < 0) result = 0

  return result
}

const getOpenPositionById = async (openPositionId: string) => {
  const openPositionOnProject = await client.openPositionsOnProject.findUnique({
    where: { id: openPositionId },
  })

  if (!openPositionOnProject) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Open position not found.")
  }

  return openPositionOnProject
}

export const applicationService = {
  createApplication,
  getApplicationById,
  getProjectPositionsOpenCount,
  getOpenPositionById,
}
