import { Prisma } from "@prisma/client"
import { StatusCodes } from "http-status-codes"
import { client } from "../../db/prisma"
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
    throw new RequestError(StatusCodes.NOT_FOUND, "Course not found")
  }
  return course
}

// Function to get courses that a user is on by user's ID
const getCoursesByUserId = async (input: Prisma.CoursesOnStudentWhereInput) => {
  const courses = await client.coursesOnStudent.findMany({
    where: input,
    select: { course: true },
  })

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
    throw new RequestError(StatusCodes.NOT_FOUND, "No course found!")
  }
  return courseInfo
}

// Function to check if a user is enrolled in an active course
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
//Function to get count of internship students
const getIsInternCount = async () => {
  const isInternCount = await client.coursesOnStudent.count({
    where: { course: { isInternship: true } },
  })
  return isInternCount
}

// Function to get count of users on a course
const getCountOfUsersOnCourse = async () => {
  const coursesWithStudentCount = await client.course.findMany({
    include: {
      _count: {
        select: { coursesOnStudent: true },
      },
    },
  })

  const studentsOnCourse = coursesWithStudentCount.map((course) => ({
    courseId: course.id,
    courseName: course.name,
    studentCount: course._count.coursesOnStudent,
  }))

  return studentsOnCourse
}

// Function to add a student to a course
const addUserToCourse = async (
  unique: Prisma.CourseWhereUniqueInput,
  studentId: Prisma.CoursesOnStudentUncheckedCreateInput["studentId"]
) => {
  const course = await client.course.findUniqueOrThrow({
    where: unique,
  })

  const existingEnrollment = await client.coursesOnStudent.findUnique({
    where: {
      courseId_studentId: { courseId: course.id, studentId },
    },
  })
  if (existingEnrollment) {
    throw new RequestError(
      StatusCodes.CONFLICT,
      "User is already enrolled in this course"
    )
  }

  const enrollment = await client.coursesOnStudent.create({
    data: {
      studentId,
      courseId: course.id,
    },
  })
  return enrollment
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
    throw new RequestError(StatusCodes.NOT_FOUND, "Course not found!")
  }

  await client.course.update({
    where: unique,
    data: input,
  })
}

// Function to delete course by it's ID as an admin
const deleteCourse = async (unique: Prisma.CourseWhereUniqueInput) => {
  const course = await client.course.findUnique({
    where: unique,
  })

  if (!course) {
    throw new RequestError(StatusCodes.NOT_FOUND, "No course found")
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
  getIsInternCount,
  getCountOfUsersOnCourse,
  isUserInActiveCourse,
  highestPriorityCourse,
  addUserToCourse,
}
