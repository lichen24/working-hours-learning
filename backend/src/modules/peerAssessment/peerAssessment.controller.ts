import { Request, Response } from "express"
import { z } from "zod"
import { StatusCodes } from "http-status-codes"
import userService from "../users/user.service"
import { peerAssessmentService } from "./peerAssessment.service"
import { peerAssessmentValidator } from "./peerAssessment.validator"
import { courseService } from "../course/course.service"

// Function to get all peer assessments
const getAllPeerAssessments = async (req: Request, res: Response) => {
  const peerAssessments = await peerAssessmentService.getAll()

  res.status(StatusCodes.OK).json(peerAssessments)
}

// Function to get peer assessment by it's ID
const getPeerAssessmentById = async (req: Request, res: Response) => {
  const { assessmentId } = req.params as z.infer<
    typeof peerAssessmentValidator.getPeerAssessmentByIdValidator
  >["params"]

  const peerAssessment = await peerAssessmentService.getById({
    id: assessmentId,
  })
  res.status(StatusCodes.OK).json(peerAssessment)
}

// Function to get peer assessments by assessor's ID
const getPeerAssessmentsByAssessorId = async (req: Request, res: Response) => {
  const { userId } = req.params as z.infer<
    typeof peerAssessmentValidator.getPeerAssessmentByUserIdValidator
  >["params"]

  const peerAssessments = await peerAssessmentService.getByAssessorId({
    assessorId: userId,
  })
  res.status(StatusCodes.OK).json(peerAssessments)
}

// Function to get peer assessments by assessed's ID
const getPeerAssessmentsByAssessedId = async (req: Request, res: Response) => {
  const { userId } = req.params as z.infer<
    typeof peerAssessmentValidator.getPeerAssessmentByUserIdValidator
  >["params"]

  const peerAssessments = await peerAssessmentService.getByAssessedId({
    assessedId: userId,
  })
  res.status(StatusCodes.OK).json(peerAssessments)
}

// Function to calculate peer assessment's average grades for each peer assessment by course's ID
const calculateUsersGradesAverageOnCourseByCourseId = async (
  req: Request,
  res: Response
) => {
  const { courseId } = req.params as z.infer<
    typeof peerAssessmentValidator.getPeerAssessmentByCourseIdValidator
  >["params"]

  const peerAssessments = await peerAssessmentService.getByCourseId({
    courseId,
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
        assessorId: assessment.assessorId,
        assessedId: assessment.assessedId,
        courseId: assessment.courseId,
        projectId: assessment.projectId,
        gradesAverage: gradesAverage.toFixed(2),
        assessorStudentName: studentNames[assessment.assessorId],
        assessedStudentName: studentNames[assessment.assessedId],
      }
    }
  )

  res.status(StatusCodes.OK).json(peerAssessmentsGradesAveragePerUser)
}

// Function to create a new peer assessment
const createNewPeerAssessment = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof peerAssessmentValidator.createPeerAssessmentValidator
  >["body"]
  const params = req.params as z.infer<
    typeof peerAssessmentValidator.createPeerAssessmentValidator
  >["params"]

  const highestPriorityCourse = await courseService.highestPriorityCourse({
    studentId: req.user!.userId,
  })

  const data = {
    ...body,
    assessorId: req.user!.userId,
    courseId: highestPriorityCourse.courseId,
    projectId: params.projectId,
    assessedId: params.assessedId,
  }

  await peerAssessmentService.create(data)
  res.sendStatus(StatusCodes.CREATED)
}

export const peerAssessmentController = {
  createNewPeerAssessment,
  getAllPeerAssessments,
  getPeerAssessmentById,
  getPeerAssessmentsByAssessorId,
  getPeerAssessmentsByAssessedId,
  calculateUsersGradesAverageOnCourseByCourseId,
}
