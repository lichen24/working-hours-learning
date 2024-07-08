import { Request, Response } from "express"
import { z } from "zod"
import { StatusCodes } from "http-status-codes"
import userService from "../users/user.service"
import { selfAssessmentService } from "./selfAssessment.service"
import { selfAssessmentValidator } from "./selfAssessment.validator"
import { courseService } from "../course/course.service"

/**
 * Function to create a new self assessment
 * Takes project's ID from URL parameters, uses user's highest priority course as courseId
 *
 * Responds with CREATED(201)
 */
const createNewSelfAssessment = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof selfAssessmentValidator.createSelfAssessmentValidator
  >["body"]
  const { projectId } = req.params as z.infer<
    typeof selfAssessmentValidator.createSelfAssessmentValidator
  >["params"]

  const highestPriorityCourse = await courseService.highestPriorityCourse({
    studentId: req.user!.userId,
  })

  const data = {
    ...body,
    userId: req.user!.userId,
    courseId: highestPriorityCourse.courseId,
    projectId,
  }

  await selfAssessmentService.create(data)
  res.status(StatusCodes.CREATED)
}

/**
 * Function to get all self assessments
 *
 * Responds with OK(200) and a json which has an array of self assessment objects
 */
const getAllSelfAssessments = async (req: Request, res: Response) => {
  const selfAssessments = await selfAssessmentService.getAll()

  res.status(StatusCodes.OK).json(selfAssessments)
}

/**
 * Function to get self assessment by its ID
 *
 * Responds with OK(200) and a json which has a self assessment object
 */
const getSelfAssessmentById = async (req: Request, res: Response) => {
  const { id } = req.params as z.infer<
    typeof selfAssessmentValidator.getSelfAssessmentValidator
  >["params"]

  const selfAssessment = await selfAssessmentService.getById({ id })

  res.status(StatusCodes.OK).json(selfAssessment)
}

/**
 * Function to get all self assessments by user's ID
 * Takes user's ID from URL parameters
 *
 * Responds with OK(200) and a json which has an array of self assessment objects
 */
const getSelfAssessmentsByUserId = async (req: Request, res: Response) => {
  const { userId } = req.params as z.infer<
    typeof selfAssessmentValidator.getSelfAssessmentByUserIdValidator
  >["params"]

  const selfAssessments = await selfAssessmentService.getByUserId({
    userId,
  })

  res.status(StatusCodes.OK).json(selfAssessments)
}

/**
 * Function to get self assessments by course's ID
 * Takes course's ID from URL parameters
 *
 * Responds with OK(200) and a json which has an array of self assessment objects
 */
const getSelfAssessmentsByCourseId = async (req: Request, res: Response) => {
  const { courseId } = req.params as z.infer<
    typeof selfAssessmentValidator.getSelfAssessmentByCourseIdValidator
  >["params"]

  const selfAssessments = await selfAssessmentService.getByCourseId({
    courseId,
  })
  res.status(StatusCodes.OK).json(selfAssessments)
}

/**
 * Function to get self assessments by project's ID
 * Takes project's ID from URL parameters
 *
 * Responds with OK(200) and a json which has an array of self assessment objects
 */
const getSelfAssessmentsByProjectId = async (req: Request, res: Response) => {
  const { projectId } = req.params as z.infer<
    typeof selfAssessmentValidator.getSelfAssessmentByProjectIdValidator
  >["params"]

  const selfAssessments = await selfAssessmentService.getByProjectId({
    projectId,
  })
  res.status(StatusCodes.OK).json(selfAssessments)
}

/**
 * Function to calculate user's grade average for self assessments by course's ID
 *
 * Responds with OK(200) and a json which has user's average grade for self assessments on a course
 * self assessment's ID, user's ID, course's ID, project's ID, average grade and student's name
 */
const calculateUsersGradesAverageOnCourseByCourseId = async (
  req: Request,
  res: Response
) => {
  const { courseId } = req.params as z.infer<
    typeof selfAssessmentValidator.getSelfAssessmentByCourseIdValidator
  >["params"]

  const selfAssessments = await selfAssessmentService.getByCourseId({
    courseId,
  })

  if (!selfAssessments.length) {
    return res
      .status(StatusCodes.NOT_FOUND)
      .send("No self assessments were found for the requested course.")
  }

  // use userId's included in selfAssessments to find the corresponding user's data
  const usersData = await userService.getUsersSimple({
    id: { in: selfAssessments.map(({ userId }) => userId) },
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
    "activityGrade",
    "goalOneGrade",
    "goalThreeGrade",
    "goalTwoGrade",
    "overallGrade",
    "presenceGrade",
    "timeGrade",
  ] as const

  const selfAssessmentsGradesAveragePerUser = selfAssessments.map(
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
        selfAssessmentId: assessment.id,
        userId: assessment.userId,
        courseId: assessment.courseId,
        projectId: assessment.projectId,
        gradesAverage: gradesAverage.toFixed(2),
        studentName: studentNames[assessment.userId],
      }
    }
  )

  res.json(selfAssessmentsGradesAveragePerUser)
}

export const selfAssessmentController = {
  createNewSelfAssessment,
  getAllSelfAssessments,
  getSelfAssessmentById,
  getSelfAssessmentsByUserId,
  getSelfAssessmentsByCourseId,
  getSelfAssessmentsByProjectId,
  calculateUsersGradesAverageOnCourseByCourseId,
}
