import type { Prisma } from "@prisma/client"
import { StatusCodes } from "http-status-codes"
import { client } from "../../db/prisma"
import type { FilterApplicationSchema } from "../../types/request-filter"
import { RequestError } from "../../utils/errors"
import { applicationUtils } from "./application.utils"

const getAllApplications = async (query?: FilterApplicationSchema) => {
  const page = Number(query?.page ?? 1)
  const take = Number(query?.take ?? 10)
  const offset = (page - 1) * take

  const filter: FilterApplicationSchema = {
    take,
    page,
    filter: query?.filter ? query.filter : "",
    status: query?.status ? query.status : undefined,
    priority: typeof query?.priority === "number" ? query.priority : undefined,
    project: query?.project ? query.project : undefined,
    projectType: query?.projectType ? query.projectType : undefined,
    sortBy: query?.sortBy ? query.sortBy : "projectId",
    orderBy: query?.orderBy ? query.orderBy : "asc",
  }

  const where: Prisma.ApplicationsOnProjectWhereInput = {
    applicant: {
      OR: [
        {
          firstName: { contains: filter.filter, mode: "insensitive" },
        },
        {
          lastName: { contains: filter.filter, mode: "insensitive" },
        },
      ],
    },
    status: filter.status,
    priority: filter.priority,
    projectId: filter.project,
    project: {
      type: filter.projectType,
    },
  }

  const countOfApplication = await client.applicationsOnProject.count({ where })

  const applications = await client.applicationsOnProject.findMany({
    where,
    select: applicationUtils.applicationSelectInput,
    take,
    skip: offset,
    orderBy: { [filter.sortBy as string]: filter.orderBy },
  })

  return {
    applications,
    countOfApplication,
    page,
    take,
  }
}

const getOpenApplications = async () => {
  const getOpenApplications = await client.applicationsOnProject.findMany({
    where: { status: "OPEN" },
  })

  return getOpenApplications
}

const getCountOfOpenApplications = async () => {
  const count = await client.applicationsOnProject.count({
    where: { status: "OPEN" },
  })
  return count
}

const rejectOpenApplications = async () => {
  await client.applicationsOnProject.updateMany({
    where: { status: "OPEN" },
    data: { status: "REJECTED" },
  })
}

const getApplicationsByUserId = async (
  input: Prisma.ApplicationsOnProjectWhereInput
) => {
  const applications = await client.applicationsOnProject.findMany({
    where: input,
    select: applicationUtils.applicationSelectInput,
  })

  return applications
}

const getApplicationsByUserIdSimplified = async (
  input: Prisma.ApplicationsOnProjectWhereInput
) => {
  const applications = await client.applicationsOnProject.findMany({
    where: { applicantId: input.applicantId, courseId: input.courseId },
    select: {
      id: true,
      priority: true,
      status: true,
      project: {
        select: {
          id: true,
          name: true,
        },
      },
    },
    take: 3,
    orderBy: { appliedAt: "desc" },
  })

  return applications
}

const getApplicationById = async (
  unique: Prisma.ApplicationsOnProjectWhereUniqueInput
) => {
  const application = await client.applicationsOnProject.findUniqueOrThrow({
    where: unique,
    select: applicationUtils.applicationSelectInput,
  })

  return application
}

const getUserManagerPositionInProject = async (
  projectUniqueInput: Prisma.ProjectWhereUniqueInput,
  manager: Prisma.ProjectMemberPositionWhereInput
) => {
  return await client.projectMemberPosition.findFirst({
    where: {
      userId: manager.userId,
      projectMemberRoles: { some: { roleId: "manager" } },
      leftAt: null,
      projectPhase: {
        endDate: null,
      },
    },
  })
}

const getApplicationsByProjectId = async (
  projectUniqueInput: Prisma.ProjectWhereUniqueInput
) => {
  return await client.applicationsOnProject.findMany({
    where: {
      project: projectUniqueInput,
    },
    select: applicationUtils.applicationSelectInput,
  })
}

const getOpenPositionById = async (
  unique: Prisma.OpenPositionsOnProjectWhereUniqueInput
) => {
  const openPositionOnProject =
    await client.openPositionsOnProject.findUniqueOrThrow({
      where: unique,
    })

  return openPositionOnProject
}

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
      projectId: input.id,
      leftAt: null,
    },
    include: {
      projectMemberRoles: {
        where: { endDate: null },
        select: { roleId: true },
      },
    },
  })

  const filledPositionsMap = filledPositions.reduce(
    (acc, pos) => {
      for (const role of pos.projectMemberRoles) {
        acc[role.roleId] = (acc[role.roleId] || 0) + 1
      }
      return acc
    },
    {} as Record<string, number>
  )

  const openPositionsCount: Record<string, number> = {}

  for (const pos of openPositions) {
    const openPositionKey = pos.roleId
    const totalOpen = pos._sum.count ?? 0
    const filled = filledPositionsMap[pos.roleId] ?? 0
    openPositionsCount[openPositionKey] = Math.max(totalOpen - filled, 0)
  }

  return openPositionsCount
}

const createApplication = async (
  input: Omit<Prisma.ApplicationsOnProjectUncheckedCreateInput, "courseId">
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
      "You already have an application with that priority"
    )
  }

  const checkExistingApplicationForRole =
    await client.applicationsOnProject.findMany({
      where: {
        applicantId: input.applicantId,
        roleId: input.roleId,
        projectId: input.projectId,
        status: "OPEN",
      },
    })

  if (checkExistingApplicationForRole.length) {
    throw new RequestError(
      StatusCodes.BAD_REQUEST,
      "You have already applied for that position"
    )
  }
  const usersCourse = await client.coursesOnStudent.findFirst({
    where: { studentId: input.applicantId },
    select: { courseId: true },
  })
  if (usersCourse == null) {
    throw new RequestError(StatusCodes.BAD_REQUEST, "user is not on a course")
  }
  await client.applicationsOnProject.create({
    data: { ...input, courseId: usersCourse?.courseId },
  })
}

const updateApplicationById = async (
  unique: Prisma.ApplicationsOnProjectWhereUniqueInput,
  input: Prisma.ApplicationsOnProjectUncheckedUpdateInput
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
    throw new RequestError(StatusCodes.NOT_FOUND, "No open applications found")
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
      const priority = input.priority
      const body = input.body
      const roleId = input.roleId

      await client.applicationsOnProject.update({
        where: { id: application.id },
        data: {
          priority: priority,
          body: body,
          roleId: roleId,
        },
      })
      break
    }
  }
}

const updateApplicationStatus = async (
  input: Prisma.ApplicationsOnProjectUncheckedUpdateInput
) => {
  const application = await client.applicationsOnProject.update({
    where: { id: input.id as string },
    data: { status: input.status },
  })

  return application
}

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
  rejectOpenApplications,
  getApplicationsByUserId,
  getApplicationsByUserIdSimplified,
  getApplicationById,
  getUserManagerPositionInProject,
  getApplicationsByProjectId,
  getOpenPositionById,
  getOpenPositionsOnProjectCount,
  createApplication,
  updateApplicationById,
  updateApplicationStatus,
  deleteApplicationById,
}
