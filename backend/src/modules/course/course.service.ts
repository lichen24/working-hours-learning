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

export const courseService = {
  getAll,
  getById,
  getCoursesByUserId,
  addCourse,
}
