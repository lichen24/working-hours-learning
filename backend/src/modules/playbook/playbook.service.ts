import { StatusCodes } from "http-status-codes"
import client from "../../db/prisma"
import { RequestError } from "../../utils/errors"
import { createPlaybook, getSemesterFromMonth } from "./playbook.validator"
import { z } from "zod"
import { Request, Response } from "express"
import { countReset } from "node:console"
//Used for creating the playbook entry
const create = async (
  input: z.infer<typeof createPlaybook>["body"],
  studentId: string,
  courseId: string,
  isIntern: boolean
) => {
  const existingPlaybook = await client.playBookEntry.findMany({
    where: { studentId: studentId },
  })

  if (!courseId) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      "This student isn't on any courses!"
    )
  }

  if (existingPlaybook.length > 0) {
    throw new RequestError(
      StatusCodes.CONFLICT,
      "This student has already returned playbook!"
    )
  }

  const currentMonth = new Date().getMonth() + 1

  const semester = getSemesterFromMonth(currentMonth)
  const dataWithSemester = {
    ...input,
    studentId: studentId,
    semester,
    isIntern: isIntern,
    courseId: courseId,
  }

  if (!dataWithSemester.accepted) {
    throw new RequestError(
      StatusCodes.BAD_REQUEST,
      "Playbook hasn't been filled!(Accepted)"
    )
  }

  //Creating the new entry according to the combined data
  return await client.playBookEntry.create({
    data: dataWithSemester,
  })
}

//Function to get all playbook entries
const getAll = async () => {
  const playbooks = await client.playBookEntry.findMany()
  if (playbooks.length === 0) {
    throw new RequestError(StatusCodes.NOT_FOUND, "No playbook entries found!")
  }
  return playbooks
}

//Function to get single playbook entries using ID (api/v1/playbook/:id)
const getById = async (id: string) => {
  const playbook = await client.playBookEntry.findUnique({
    where: {
      id,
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

const fetchUserId = async (req: Request, res: Response) => {
  const userId = req.user!.userId
  if (!userId) {
    throw new RequestError(StatusCodes.NOT_FOUND, "UserID not found!")
  }
  return userId
}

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

const playbookService = {
  create,
  getAll,
  getById,
  deleteById,
  fetchUserId,
  getStudentsCourses,
}

export default playbookService
