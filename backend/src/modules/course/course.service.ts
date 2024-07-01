import { Prisma } from "@prisma/client"
import { StatusCodes } from "http-status-codes"
import client from "../../db/prisma"
import { RequestError } from "../../utils/errors"

const getAll = async () => {
  return await client.course.findMany()
}

const getById = async (unique: Prisma.CourseWhereUniqueInput) => {
  const course = await client.course.findUnique({ where: unique })
  if (!course) {
    throw new RequestError(StatusCodes.NOT_FOUND, "course not found")
  }
  return course
}

const addCourse = async (data: Prisma.CourseCreateInput) => {
  return await client.course.create({
    data: {
      name: data.name,
      isActive: data.isActive,
      isInternship: data.isInternship,
      requiredHours: data.requiredHours,
    },
  })
}

const getCoursesByUserId = async (userId: string) => {
  return await client.coursesOnStudent.findMany({
    where: {
      studentId: userId,
    },
    include: { course: true, student: true },
  })
}

/**
 * Function to check if a user is enrolled in an active course
 */
async function isUserInActiveCourse(userId: string): Promise<boolean> {
  const result = await client.coursesOnStudent.findFirst({
    where: { studentId: userId, course: { isActive: true } },
  })
  
  return !!result
}

const getRequiredHours = async (unique: Prisma.CourseWhereUniqueInput) => {
  return await client.course.findUnique({
    where: unique,
    select: {
      name: true,
      requiredHours: true,
    },
  })
}

export const courseService = {
  getAll,
  getById,
  getCoursesByUserId,
  addCourse,
  getRequiredHours,
  isUserInActiveCourse,
}
