import { Request, Response } from "express"
import { z } from "zod"
import { StatusCodes } from "http-status-codes"
import userService from "../users/user.service"
import { peerAssessmentService } from "./peerAssessment.service"
import { peerAssessmentValidator } from "./peerAssessment.validator"
import { courseService } from "../course/course.service"

/**
 * Function to create a new peer assessment
 * Takes project's ID and assessed's Id from URL parameters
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

/**
 * Function to get all peer assessments
 *
 * Responds with OK(200) and a json which has an array of peer assessment objects
 */
const getAllPeerAssessments = async (req: Request, res: Response) => {
  const peerAssessments = await peerAssessmentService.getAll()

  res.status(StatusCodes.OK).json(peerAssessments)
}

/**
 * Function to get peer assessment by it's ID
 * Takes ID from URL parameters
 *
 * Responds with OK(200) and a json which has an peer assessment object
 */
const getPeerAssessmentById = async (req: Request, res: Response) => {
  const { id } = req.params as z.infer<
    typeof peerAssessmentValidator.getPeerAssessmentValidation
  >["params"]

  const peerAssessment = await peerAssessmentService.getById({ id })
  res.status(StatusCodes.OK).json(peerAssessment)
}

/**
 * Function to get peer assessments by assesser's ID
 * Takes assesser's ID from URL parameters
 *
 * Responds with OK(200) and a json which has an array of peer assessment objects
 */
const getPeerAssessmentsByAssesserId = async (req: Request, res: Response) => {
  const params = req.params as z.infer<
    typeof peerAssessmentValidator.getPeerAssessmentValidation
  >["params"]

  const peerAssessments = await peerAssessmentService.getByAssesserId({
    assesserId: params.id,
  })
  res.status(StatusCodes.OK).json(peerAssessments)
}

/**
 * Function to get peer assessments by assessed's ID
 * Takes assessed's ID from URL parameters
 *
 * Responds with OK(200) and a json which has an array of peer assessment objects
 */
const getPeerAssessmentsByAssessedId = async (req: Request, res: Response) => {
  const params = req.params as z.infer<
    typeof peerAssessmentValidator.getPeerAssessmentValidation
  >["params"]

  const peerAssessments = await peerAssessmentService.getByAssessedId({
    assessedId: params.id,
  })
  res.status(StatusCodes.OK).json(peerAssessments)
}

/**
 * Function to calculate peer assessment's average grades for each peer assessment by course's ID
 * Takes course's ID from URL parameters
 *
 * Responds with OK(200)
 * and json which has an array of peer assessment objects with calculated average grade
 * and assesser's and assessed's names
 */
const calculateUsersGradesAverageOnCourseByCourseId = async (
  req: Request,
  res: Response
) => {
  const params = req.params as z.infer<
    typeof peerAssessmentValidator.getPeerAssessmentValidation
  >["params"]

  const peerAssessments = await peerAssessmentService.getByCourseId({
    courseId: params.id,
  })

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

  res.status(StatusCodes.OK).json(peerAssessmentsGradesAveragePerUser)
}
export const peerAssessmentController = {
  createNewPeerAssessment,
  getAllPeerAssessments,
  getPeerAssessmentById,
  getPeerAssessmentsByAssesserId,
  getPeerAssessmentsByAssessedId,
  calculateUsersGradesAverageOnCourseByCourseId,
}
