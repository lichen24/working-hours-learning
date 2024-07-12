import { StatusCodes } from "http-status-codes"
import { Prisma } from "@prisma/client"
import client from "../../db/prisma"
import { RequestError } from "../../utils/errors"

// Function to get all courses
const getAll = async () => {
  const courses = await client.course.findMany()
  if (!courses.length) {
    throw new RequestError(StatusCodes.NOT_FOUND, "No courses found!")
  }
  return courses
}

// Function to get course's by ID
const getById = async (unique: Prisma.CourseWhereUniqueInput) => {
  const course = await client.course.findUnique({ where: unique })

  if (!course) {
    throw new RequestError(StatusCodes.NOT_FOUND, "course not found")
  }
  return course
}

// Function to get courses that a user is on by user's ID
const getCoursesByUserId = async (input: Prisma.CoursesOnStudentWhereInput) => {
  const courses = await client.coursesOnStudent.findMany({
    where: input,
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

// Function to return required hours for a course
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

// Function to check if a user is enrolled in an active course
// Returns true/false if the user is on an active course
const isUserInActiveCourse = async (
  unique: Prisma.CoursesOnStudentWhereInput
): Promise<boolean> => {
  const result = await client.coursesOnStudent.findFirst({
    where: { studentId: unique.studentId, course: { isActive: true } },
  })
  return !!result
}

// Function to find the highest priority course for the assessor
// Filters to be only active courses
// Then finds the lowest priorityIndex number, internship has the lowest
const highestPriorityCourse = async (
  input: Prisma.CoursesOnStudentWhereInput
) => {
  const courses = await getCoursesByUserId(input)

  const highestPriorityCourse = courses
    .filter((item) => item.course.isActive)
    .reduce((max, item) => {
      if (item.course.priorityIndex < max.course.priorityIndex) {
        return item
      } else {
        return max
      }
    })

  return {
    courseId: highestPriorityCourse.course.id,
    isInternship: highestPriorityCourse.course.isInternship,
  }
}

// Function to create a new course
const create = async (input: Prisma.CourseCreateInput) => {
  const existingCourse = await client.course.findUnique({
    where: { name: input.name, isActive: input.isActive },
  })

  if (existingCourse) {
    throw new RequestError(
      StatusCodes.BAD_REQUEST,
      "Course with that name already exists!"
    )
  }

  await client.course.create({
    data: input,
  })
}

// Function to update a course by it's ID
const update = async (
  unique: Prisma.CourseWhereUniqueInput,
  input: Prisma.CourseUpdateInput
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
    data: input,
  })
}

// Function to delete course by it's ID as a teacher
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

export const courseService = {
  create,
  update,
  deleteCourse,
  getAll,
  getById,
  getCoursesByUserId,
  getRequiredHours,
  isUserInActiveCourse,
  highestPriorityCourse,
}
