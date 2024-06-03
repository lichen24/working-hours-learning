import { StatusCodes } from "http-status-codes"
import client from "../../db/prisma"
import { RequestError } from "../../utils/errors"
import { playbookValidator } from "./playbook.validator"
import { z } from "zod"
import { Request, Response } from "express"
import { Prisma, Semester } from "@prisma/client"

/**
 * Function to create new playbook entries
 * 
 * @param input - Is playbook filled
 * @param studentId - Student's ID
 * @param courseId - Course's ID
 * @param isIntern - Is the student an intern
 * @returns created playbook entry object
 */
const create = async (
  input: z.infer<typeof playbookValidator.createPlaybook>["body"],
  studentId: string,
  courseId: string,
  isIntern: boolean
) => {

  if (!courseId) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      "This student isn't on any courses!"
    )
  }
  const currentMonth = new Date().getMonth() + 1

  const semester = getSemesterFromMonth(currentMonth)

  const existingPlaybook = await client.playBookEntry.findMany({
    where: { 
      studentId: studentId,
      semester: semester
    },
  })

  if (existingPlaybook.length > 0) {
    throw new RequestError(
      StatusCodes.CONFLICT,
      "This student has already returned playbook in this semester!"
    )
  }

  const playbookData = {
    ...input,
    studentId: studentId,
    semester,
    isIntern: isIntern,
    courseId: courseId,
  }

  if (!playbookData.accepted) {
    throw new RequestError(
      StatusCodes.BAD_REQUEST,
      "Playbook hasn't been filled!(Accepted)"
    )
  }

  return await client.playBookEntry.create({
    data: playbookData,
  })
}

/**
 * Function for getting all playbooks
 * 
 * @param req 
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
 * @param id - playbook's ID
 * @returns a playbook
 */
const getById = async (unique: Prisma.PlayBookEntryWhereUniqueInput["id"]) => {
  const playbook = await client.playBookEntry.findUnique({
    where: {
      id: unique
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
 * @param unique 
 * @returns playbook entries for the specific student
 */
const getByStudentId = async (
  unique: Prisma.PlayBookEntryWhereUniqueInput["studentId"]
) => {
  const playbook =  await client.playBookEntry.findMany({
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
 * @param unique 
 * @returns playbook entries for the specific course
 */
const getByCourseId = async (
  unique: Prisma.PlayBookEntryWhereUniqueInput["courseId"]
) => {
  const playbook = await client.playBookEntry.findMany({
    where: {courseId: unique }
  })
  if (playbook.length === unique) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Playbook entry not found")
  }
  return playbook
}

/**
 * Used to delete playbooks by their ID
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
 * Function used to fetch the ID of currently logged-in user
 * @param req 
 * @param res 
 * @returns user's ID
 */
const fetchUserId = async (req: Request, res: Response) => {
  const userId = req.user!.userId
  if (!userId) {
    throw new RequestError(StatusCodes.NOT_FOUND, "UserID not found!")
  }
  return userId
}

/**
 * Function to get student's courses and process them
 * 
 * @param studentId - Student's ID
 * @returns - An array of objects which have student's courses information, ID, name and if it is an internship
 */
const getStudentsCourses = async (studentId: string) => {
  const studentsCourses = await client.coursesOnStudent.findMany({
    where: {
      studentId,
    },
  })

  const processedStudentsCourses = await Promise.all(
    studentsCourses.map(async (course) => {
      const courseDetails = await client.course.findUnique({
        where: {
          id: course.courseId,
        },
      })
      if (!courseDetails) {
        throw new RequestError(
          StatusCodes.NOT_FOUND,
          "Course details not found!"
        )
      }
      return {
        courseId: course.courseId,
        courseName: courseDetails.name,
        isInternship: courseDetails.name.toLowerCase() === "internship",
      }
    })
  )

  const validStudentsCourses = processedStudentsCourses.filter(
    (course) => course !== null
  )
  return validStudentsCourses
}

/**
 * Function that determines the current semester based on provided month
 * 
 * @param month - The numeric value of current month (January = 1, February = 2 etc.)
 * @returns - The current semester: SPRING for january to April, SUMMER for May to August and AUTUMN for September to December
 */
const getSemesterFromMonth = (month: number): Semester => {
  if (month >= 1 && month <= 4) {
    return "SPRING"
  } else if (month >= 5 && month <= 8) {
    return "SUMMER"
  } else {
    return "AUTUMN"
  }
}

const playbookService = {
  create,
  getAll,
  getById,
  deleteById,
  fetchUserId,
  getStudentsCourses,
  getByStudentId,
  getByCourseId,
}

export default playbookService
