import { StatusCodes } from "http-status-codes"
import { Prisma } from "@prisma/client"
import client from "../../db/prisma"
import { RequestError } from "../../utils/errors"

/**
 * Function to create a new course
 *
 * @param data - name, isActive, isInternship and required hours
 */
const create = async (data: Prisma.CourseCreateInput) => {
  const existingCourse = await client.course.findUnique({
    where: { name: data.name, isActive: data.isActive },
  })

  if (existingCourse) {
    throw new RequestError(
      StatusCodes.BAD_REQUEST,
      "Course with that name already exists!"
    )
  }

  await client.course.create({
    data,
  })
}

/**
 * Function to update a course by it's ID
 *
 * @param unique - course's ID
 * @param data - name, isActive, requiredHours, isInternship
 */
const update = async (
  unique: Prisma.CourseWhereUniqueInput,
  data: Prisma.CourseUpdateInput
) => {
  const course = await client.course.findUnique({
    where: unique,
  })

  if (!course) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      "Course with that ID not found!"
    )
  }

  await client.course.update({
    where: unique,
    data: data,
  })
}

/**
 * Function to delete course by it's ID as a teacher
 *
 * @param unique - Course's ID
 */
const deleteCourse = async (unique: Prisma.CourseWhereUniqueInput) => {
  const course = await client.course.findUnique({
    where: unique,
  })

  if (!course) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      "No course found with that ID"
    )
  }

  await client.course.delete({
    where: unique,
  })
}

/**
 * Function to get all courses
 *
 * @returns - an array of course objects
 */
const getAll = async () => {
  const courses = await client.course.findMany()
  if (!courses.length) {
    throw new RequestError(StatusCodes.NOT_FOUND, "No courses found!")
  }
  return courses
}

/**
 * Function to get course's by ID
 *
 * @param unique - course's ID
 * @returns - a course object
 */
const getById = async (unique: Prisma.CourseWhereUniqueInput) => {
  const course = await client.course.findUnique({ where: unique })

  if (!course) {
    throw new RequestError(StatusCodes.NOT_FOUND, "course not found")
  }
  return course
}

/**
 * Function to get courses that a user is on by user's ID
 *
 * @param userId - user's ID
 * @returns - An array of course objects
 */
const getCoursesByUserId = async (
  unique: Prisma.CoursesOnStudentWhereUniqueInput["studentId"]
) => {
  const courses = await client.coursesOnStudent.findMany({
    where: {
      studentId: unique,
    },
    include: { course: true, student: true },
  })

  if (!courses.length) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      "No courses found for this student!"
    )
  }
  return courses
}

/**
 * Function to check if a user is enrolled in an active course
 *
 * Returns true/false if the user is on an active course
 */
const isUserInActiveCourse = async (
  unique: Prisma.CoursesOnStudentWhereUniqueInput["studentId"]
): Promise<boolean> => {
  const result = await client.coursesOnStudent.findFirst({
    where: { studentId: unique, course: { isActive: true } },
  })
  return !!result
}

/**
 * Function to return required hours for a course
 *
 * @param unique - ID of the course
 * @returns - course object with name and required hours data
 */
const getRequiredHours = async (unique: Prisma.CourseWhereUniqueInput) => {
  const courseInfo = await client.course.findUnique({
    where: unique,
    select: {
      name: true,
      requiredHours: true,
    },
  })

  if (!courseInfo) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      "No course with this ID found!"
    )
  }
  return courseInfo
}

export const courseService = {
  create,
  update,
  deleteCourse,
  getAll,
  getById,
  getCoursesByUserId,
  getRequiredHours,
  isUserInActiveCourse,
}
