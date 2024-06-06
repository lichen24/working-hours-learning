import { Prisma } from "@prisma/client"
import client from "../../db/prisma"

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
    include: {
      role: true,
      project: true,
      applicant: true,
      course: true,
      skill: true,
    },
  })

  // Map the result to a simplified format
  return result.map((application) => ({
    id: application.id,
    status: application.status,
    priority: application.priority,
    appliedAt: application.appliedAt,
    project: {
      id: application.project.id,
      name: application.project.name,
      description: application.project.description,
      type: application.project.type,
    },
    role: application.role,
    skill: application.skill,
    applicant: {
      id: application.applicantId,
      firstName: application.applicant.firstName,
      lastName: application.applicant.lastName,
      email: application.applicant.email,
      bio: application.applicant.bio,
    },
    course: application.course,
  }))
}

/**
 * Function to check if a user is enrolled in an active course
 */
async function isUserInActiveCourse(
  userId: string,
  courseId: string
): Promise<boolean> {
  const result = await client.coursesOnStudent.findFirst({
    where: { courseId, studentId: userId, course: { isActive: true } },
  })

  return !!result
}

/**
 * Function to get the count of open positions in a project for a specific role
 */
async function getProjectPositionsOpenCount(
  projectId: string,
  roleId: string
): Promise<number> {
  const totalOpenPositions =
    (
      await client.openPositionsOnProject.findFirst({
        where: { projectId, roleId },
        select: {
          count: true,
        },
      })
    )?.count ?? 0

  const positionUsed = await client.projectMemberPosition.count({
    where: { projectId, roleId },
  })

  let result = totalOpenPositions - positionUsed
  if (result < 0) result = 0

  return result
}

export const applicationService = {
  createApplication,
  findApplicationByFilter,
  isUserInActiveCourse,
  getProjectPositionsOpenCount,
}
