import { Prisma } from "@prisma/client"
import { StatusCodes } from "http-status-codes"
import { client } from "../../db/prisma"
import type { AllPaginatedCoursesFilter } from "../../types/request-filter"
import { RequestError } from "../../utils/errors"

const getAll = async (filterOptions?: AllPaginatedCoursesFilter) => {
  const page = Number(filterOptions?.page ?? 1)
  const take = Number(filterOptions?.take ?? 10)
  const offset = (page - 1) * take

  const filter = {
    take,
    offset,
    name: String(filterOptions?.name ?? ""),
    status: filterOptions?.status ?? [],
  }

  const now = new Date()
  let endDate: object | undefined = undefined
  if (
    filter.status.includes("ONGOING") &&
    !filter.status.includes("COMPLETED")
  ) {
    endDate = { gt: now }
  } else if (
    filter.status.includes("COMPLETED") &&
    !filter.status.includes("ONGOING")
  ) {
    endDate = { lt: now }
  }

  await client.course.updateMany({
    where: {
      endDate: { lt: now },
      isActive: true,
    },
    data: { isActive: false },
  })

  const data = await client.course.findMany({
    where: {
      ...(endDate && { endDate }),
      name: { contains: filter.name, mode: Prisma.QueryMode.insensitive },
    },
    take,
    skip: offset,
  })

  const count = await client.course.count({
    where: {
      ...(endDate && { endDate }),
      name: { contains: filter.name, mode: Prisma.QueryMode.insensitive },
    },
  })

  return { data, count }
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
    isActive: course.isActive,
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

  const updateData = { ...input }
  const now = new Date()
  let completed = false
  if (input.endDate) {
    const endDate =
      input.endDate instanceof Date
        ? input.endDate
        : new Date(input.endDate as Date | string)
    if (endDate < now) {
      updateData.isActive = false
      completed = true
    }
  } else if (course.endDate && new Date(course.endDate) < now) {
    updateData.isActive = false
    completed = true
  }

  if ("status" in input && input.status === "COMPLETED") {
    updateData.isActive = false
    completed = true
  }
  await client.course.update({
    where: unique,
    data: updateData,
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
