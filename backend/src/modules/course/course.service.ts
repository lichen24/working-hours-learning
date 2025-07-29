import { Prisma } from "@prisma/client"
import { StatusCodes } from "http-status-codes"
import { client } from "../../db/prisma"
import { RequestError } from "../../utils/errors"

const getAll = async () => {
  const courses = await client.course.findMany()

  return courses
}

const getById = async (unique: Prisma.CourseWhereUniqueInput) => {
  const course = await client.course.findUniqueOrThrow({
    where: unique,
    include: {
      coursesOnStudent: {
        select: {
          student: {
            select: {
              firstName: true,
              lastName: true,
            },
          },
        },
      },
    },
  })

  return course
}

const getCoursesByUserId = async (input: Prisma.CoursesOnStudentWhereInput) => {
  const courses = await client.coursesOnStudent.findMany({
    where: input,
    select: { course: true },
  })

  return courses
}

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

const getStudentsApplicationForCourses = async () => {
  const studentsOnCourses = await client.course.findMany({
    include: {
      coursesOnStudent: {
        select: {
          student: {
            select: {
              firstName: true,
              lastName: true,
              id: true,
              studentProfile: {
                select: {
                  enrollmentYear: true,
                },
              },
            },
          },
        },
      },
    },
  })

  return studentsOnCourses
}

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

const create = async (input: Prisma.CourseCreateInput) => {
  const existingCourse = await client.course.findUnique({
    where: { name: input.name, isActive: input.isActive },
  })

  if (existingCourse) {
    throw new RequestError(
      StatusCodes.BAD_REQUEST,
      "Course name already in use"
    )
  }

  await client.course.create({
    data: input,
  })
}

const update = async (
  unique: Prisma.CourseWhereUniqueInput,
  input: Prisma.CourseUpdateInput
) => {
  const course = await client.course.findUnique({
    where: unique,
  })

  if (!course) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Course not found")
  }

  await client.course.update({
    where: unique,
    data: input,
  })
}

const deleteCourse = async (unique: Prisma.CourseWhereUniqueInput) => {
  const course = await client.course.findUnique({
    where: unique,
  })

  if (!course) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Course not found")
  }

  await client.course.delete({
    where: unique,
  })
}

export const courseService = {
  getAll,
  getById,
  getCoursesByUserId,
  getCountOfUsersOnCourse,
  getStudentsApplicationForCourses,
  addUserToCourse,
  create,
  update,
  deleteCourse,
}
