import { Request, Response } from "express"
import { z } from "zod"

import { StatusCodes } from "http-status-codes"
import userService from "../users/user.service"
import { peerAssessmentService } from "./peerAssessment.service"
import { peerAssessmentValidator } from "./peerAssessment.validator"

const createNewPeerAssessment = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof peerAssessmentValidator.createPeerAssessmentValidation
  >["body"]

  if (body.assessedId == body.assesserId) {
    res
      .status(StatusCodes.NOT_FOUND)
      .send("You cannot create peer assessments for yourself.")
  }

  await peerAssessmentService.create(body)
  res
    .status(StatusCodes.CREATED)
    .send("Successfully created new peer assessment.")
}

const getAllPeerAssessments = async (res: Response) => {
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
