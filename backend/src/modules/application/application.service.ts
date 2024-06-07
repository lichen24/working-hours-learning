import { Prisma } from "@prisma/client"
import { StatusCodes } from "http-status-codes"
import client from "../../db/prisma"
import { RequestError } from "../../utils/errors"
import { applicationUtils } from "./application.utils"

async function createApplication(
  createInput: Prisma.ApplicationsOnProjectUncheckedCreateInput
) {
  await client.applicationsOnProject.create({
    data: createInput,
  })
}

interface IApplicationFilter {
  projectId?: string
  roleId?: string
  applicantId?: string
  courseId?: string
  enrollmentYear?: number
}

// Function to find applications based on a filter
async function findApplicationByFilter(filter: IApplicationFilter) {
  const result = await client.applicationsOnProject.findMany({
    orderBy: {
      priority: "asc",
    },
    where: {
      ...filter,
      applicant: {
        studentProfile: {
          enrollmentYear: filter.enrollmentYear,
        },
      },
    },
    include: applicationUtils.applicationIncludeInput,
  })

  // Map the result to a simplified format
  return result.map(applicationUtils.applicationOnProjectResponseMap)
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
      roleId: openPositionsOnProject.roleId,
    },
  })

  const totalOpenPositions = openPositionsOnProject.count
  let result = totalOpenPositions - positionUsed
  if (result < 0) result = 0

  return result
}

const getOpenPositionById = async (openPositionId: string) => {
  return await client.openPositionsOnProject.findUnique({
    where: { id: openPositionId },
  })
}

export const applicationService = {
  createApplication,
  findApplicationByFilter,
  getProjectPositionsOpenCount,
  getOpenPositionById,
}
