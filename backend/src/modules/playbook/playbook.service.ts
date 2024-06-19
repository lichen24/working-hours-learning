import { StatusCodes } from "http-status-codes"
import client from "../../db/prisma"
import { RequestError } from "../../utils/errors"
import { Request, Response } from "express"
import { Prisma, Semester } from "@prisma/client"

/**
 * Function to create a new playbook entry
 *
 * @param data - id, semester, isIntern, accepted, courseId, studentId and createdAt
 * @returns created playbook entry object
 */
const create = async (data: Prisma.PlayBookEntryUncheckedCreateInput) => {
  const existingPlaybook = await client.playBookEntry.findMany({
    where: {
      studentId: data.studentId,
      semester: data.semester,
    },
  })

  if (existingPlaybook.length > 0) {
    throw new RequestError(
      StatusCodes.CONFLICT,
      "This student has already returned playbook in this semester!"
    )
  }

  if (!data.accepted) {
    throw new RequestError(
      StatusCodes.BAD_REQUEST,
      "Playbook hasn't been filled!(Accepted)"
    )
  }

  //Need to add so it can also be 0 if the worktime is custom and then updated later by admin
  if (data.isIntern) {
    if (![0, 7, 14].includes(data.internshipLength as number)) {
      throw new RequestError(
        StatusCodes.BAD_REQUEST,
        "Internship's length must be 0, 7 or 14 weeks."
      )
    }
  }

  return await client.playBookEntry.create({
    data,
  })
}

/**
 * Function to update playbook entry object so admin can change internship's length
 *
 * @param data - Internship's length from body
 * @param unique  - Student's ID
 * @returns - Updated playbook entry object
 */
const update = async (
  data: Prisma.PlayBookEntryUpdateInput,
  unique: Prisma.PlayBookEntryWhereUniqueInput["studentId"]
) => {
  const currentSemester = getSemesterFromMonth()
  const playbooks = await client.playBookEntry.findMany({
    where: { studentId: unique, semester: currentSemester },
  })

  const latestPlaybook = playbooks[0]

  if (!data) {
    throw new RequestError(
      StatusCodes.BAD_REQUEST,
      "Internship's length is required!"
    )
  }

  if (playbooks.length === 0) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      "No playbook entry found for this student!"
    )
  }

  if (!latestPlaybook.isIntern) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Student isn't an intern!")
  }

  return await client.playBookEntry.update({
    where: { id: latestPlaybook.id },
    data: {
      internshipLength: data.internshipLength,
    },
  })
}

/**
 * Function for getting all playbooks
 *
 * @returns all playbook entries
 */
const getAll = async () => {
  const playbooks = await client.playBookEntry.findMany()
  if (playbooks.length === 0) {
    throw new RequestError(StatusCodes.NOT_FOUND, "No playbook entries found!")
  }
  return playbooks
}

/**
 * Function to fetch playbook by its ID
 *
 * @param id - playbook's ID
 * @returns a playbook
 */
const getById = async (unique: Prisma.PlayBookEntryWhereUniqueInput["id"]) => {
  const playbook = await client.playBookEntry.findUnique({
    where: {
      id: unique,
    },
  })
  if (!playbook) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      "No playbook entry with this ID"
    )
  }
  return playbook
}

/**
 * Function to fetch playbook entry with student's ID
 *
 * @returns playbook entries for the specific student
 */
const getByStudentId = async (
  unique: Prisma.PlayBookEntryWhereUniqueInput["studentId"]
) => {
  const playbook = await client.playBookEntry.findMany({
    where: { studentId: unique },
  })
  if (playbook.length === 0) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Playbook entry not found")
  }
  return playbook
}

/**
 * Function to fetch playbook entry with course's ID
 *
 * @returns playbook entries for the specific course
 */
const getByCourseId = async (
  unique: Prisma.PlayBookEntryWhereUniqueInput["courseId"]
) => {
  const playbook = await client.playBookEntry.findMany({
    where: { courseId: unique },
  })
  if (playbook.length === 0) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Playbook entry not found")
  }
  return playbook
}

/**
 * Used to delete playbooks by their ID
 *
 * @param id - Playbook's ID
 */
const deleteById = async (id: string) => {
  const playbook = await client.playBookEntry.findUnique({
    where: { id },
  })

  if (!playbook) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Playbook entry not found")
  }

  await client.playBookEntry.delete({
    where: { id },
  })
}

/**
 * Function to get student's courses and process them
 *
 * @param studentId - Student's ID
 * @returns student's courses
 */
const getStudentsCourses = async (studentId: string) => {
  const courses = await client.coursesOnStudent.findMany({
    where: {
      studentId: studentId,
    },
    include: { course: true },
  })
  return courses
}

/**
 * Functio to get student's course information
 *
 * @returns course's ID and if the course is an internship
 */
const getCourseInfoForStudent = async (req: Request, res: Response) => {
  const userId = req.user!.userId

  const studentsCourses = await playbookService.getStudentsCourses(userId)
  const reversedStudentsCourses = studentsCourses.slice().reverse()

  const isIntern = reversedStudentsCourses.some(
    (course) => course.course.isInternship
  )

  let courseId
  if (isIntern) {
    const internshipCourse = reversedStudentsCourses.find(
      (course) => course.course.isInternship
    )

    if (!internshipCourse) {
      throw new RequestError(StatusCodes.NOT_FOUND, "Undefined")
    }
    courseId = internshipCourse.courseId
  } else {
    if (reversedStudentsCourses.length > 0) {
      courseId = reversedStudentsCourses[0].courseId
    } else {
      throw new RequestError(StatusCodes.NOT_FOUND, "Course not found")
    }
  }
  return { courseId, isIntern }
}

/**
 * Function that determines the current semester based on provided month
 *
 * @returns - The current semester: SPRING for january to April, SUMMER for May to August and AUTUMN for September to December
 */

const getSemesterFromMonth = (): Semester => {
  const currentMonth = new Date().getMonth() + 1

  if (currentMonth >= 1 && currentMonth <= 4) {
    return "SPRING"
  } else if (currentMonth >= 5 && currentMonth <= 8) {
    return "SUMMER"
  } else {
    return "AUTUMN"
  }
}

export const playbookService = {
  create,
  getAll,
  getById,
  deleteById,
  getStudentsCourses,
  getByStudentId,
  getByCourseId,
  getSemesterFromMonth,
  getCourseInfoForStudent,
  update,
}
