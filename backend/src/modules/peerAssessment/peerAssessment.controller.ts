import { Request, Response } from "express"
import { z } from "zod"
import { StatusCodes } from "http-status-codes"
import userService from "../users/user.service"
import { peerAssessmentService } from "./peerAssessment.service"
import { peerAssessmentValidator } from "./peerAssessment.validator"
import { courseService } from "../course/course.service"

/**
 * Function to create a new peer assessment
 *
 * Responds with CREATED(201)
 */
const createNewPeerAssessment = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof peerAssessmentValidator.createPeerAssessmentValidation
  >["body"]
  const params = req.params as z.infer<
    typeof peerAssessmentValidator.createPeerAssessmentValidation
  >["params"]

  // Fetches assesser's courses by assesser's ID
  const assessersCourses = await courseService.getCoursesByUserId({
    studentId: req.user!.userId,
  })

  /**
   * Used to find the highest priority course for the assesser
   * Filters to be only active courses
   * Then finds the lowest priorityIndex number, internship has the lowest
   * Returns the highest priority
   */
  const highestPriorityCourse = assessersCourses
    .filter((item) => item.course.isActive)
    .reduce((max, item) => {
      if (item.course.priorityIndex < max.course.priorityIndex) {
        return item
      } else {
        return max
      }
    })
  console.log(params)
  const data = {
    ...body,
    assesserId: req.user!.userId,
    courseId: highestPriorityCourse.course.id,
    projectId: params.projectId,
    assessedId: params.assessedId,
  }

  await peerAssessmentService.create(data)
  res.sendStatus(StatusCodes.CREATED)
}

const getAllPeerAssessments = async (req: Request, res: Response) => {
  const response = await peerAssessmentService.getAll()

  if (!response.length) {
    return res
      .status(StatusCodes.NOT_FOUND)
      .send("No peer assessment records were found.")
  }

  res.json(response)
}

const getPeerAssessmentById = async (req: Request, res: Response) => {
  const response = await peerAssessmentService.get({ id: req.params.id })

  if (!response) {
    return res
      .status(StatusCodes.NOT_FOUND)
      .send("The requested peer assessment could not be found.")
  }

  res.json(response)
}

const getPeerAssessmentsByAssesserId = async (req: Request, res: Response) => {
  const response = await peerAssessmentService.getByAssesserId(req.params.id)

  if (!response.length) {
    return res
      .status(StatusCodes.NOT_FOUND)
      .send("No peer assessments were found for the requested assesser.")
  }

  res.json(response)
}

const getPeerAssessmentsByAssessedId = async (req: Request, res: Response) => {
  const response = await peerAssessmentService.getByAssessedId(req.params.id)

  if (!response.length) {
    return res
      .status(StatusCodes.NOT_FOUND)
      .send("No peer assessments were found for the requested assessed.")
  }

  res.json(response)
}

const calculateUsersGradesAverageOnCourseByCourseId = async (
  req: Request,
  res: Response
) => {
  const peerAssessments = await peerAssessmentService.getByCourseId(
    req.params.id
  )

  if (!peerAssessments.length) {
    return res
      .status(StatusCodes.NOT_FOUND)
      .send("No peer assessments were found for the requested course.")
  }

  // use userId's (assessedId) included in peerAssessments to find the corresponding user's data
  const usersData = await userService.getUsersSimple({
    id: { in: peerAssessments.map(({ assessedId }) => assessedId) },
  })

  // collect student names into an object that can be indexed with userId
  let studentNames: { [key: string]: string } = {}
  if (Array.isArray(usersData)) {
    usersData.forEach((user) => {
      studentNames[user.id] = `${user.firstName} ${user.lastName}`
    })
  }

  // NOTE: if grades change then this will have to be manually adjusted.
  // defining this so that we can index assessment grades without TS errors.
  const grades = [
    "activeGrade",
    "attendanceGrade",
    "performanceGrade",
    "technicalGrade",
    "softSkillsGrade",
    "describeGrade",
    "workAgainGrade",
  ] as const

  const peerAssessmentsGradesAveragePerUser = peerAssessments.map(
    (assessment) => {
      // sum up all the grades for each assessment
      const totalGrade = grades.reduce(
        (sum, grade) => sum + assessment[grade],
        0
      )

      // calculate the average of the combined grades
      const gradesAverage = totalGrade / grades.length

      // finally return each assessment with our new data
      return {
        peerAssessmentId: assessment.id,
        assesserId: assessment.assesserId,
        assessedId: assessment.assessedId,
        courseId: assessment.courseId,
        projectId: assessment.projectId,
        gradesAverage: gradesAverage.toFixed(2),
        assesserStudentName: studentNames[assessment.assesserId],
        assessedStudentName: studentNames[assessment.assessedId],
      }
    }
  )

  res.json(peerAssessmentsGradesAveragePerUser)
}
export const peerAssessmentController = {
  createNewPeerAssessment,
  getAllPeerAssessments,
  getPeerAssessmentById,
  getPeerAssessmentsByAssesserId,
  getPeerAssessmentsByAssessedId,
  calculateUsersGradesAverageOnCourseByCourseId,
}
