import { z } from "zod"
import { Request, Response } from "express"

import { createPeerAssessment } from "./peerAssessment.validator"
import { peerAssessmentService } from "./peerAssessment.service"
import userService from "../users/user.service"

const getPeerAssessmentById = async (req: Request, res: Response) => {
  try {
    const response = await peerAssessmentService.get(req.params.id)

    if (!response) {
      return res
        .status(404)
        .send("The requested peer assessment could not be found.")
    }

    res.json(response)
  } catch {
    res.status(500).send("Oops! Something went wrong.")
  }
}

const getAllPeerAssessments = async (res: Response) => {
  try {
    const response = await peerAssessmentService.getAll()

    if (!response.length) {
      return res.status(404).send("No peer assessment records were found.")
    }

    res.json(response)
  } catch {
    res.status(500).send("Oops! Something went wrong.")
  }
}

const createNewPeerAssessment = async (req: Request, res: Response) => {
  try {
    const body = req.body as z.infer<typeof createPeerAssessment>["body"]

    if (body.assessedId == body.assesserId) {
      res.status(400).send("You cannot create peer assessments for yourself.")
    }

    await peerAssessmentService.create(body)
    res.status(201).send("Successfully created new peer assessment.")
  } catch {
    res.status(500).send("Oops! Something went wrong.")
  }
}

const getPeerAssessmentsByAssesserId = async (req: Request, res: Response) => {
  try {
    const response = await peerAssessmentService.getByAssesserId(req.params.id)

    if (!response.length) {
      return res
        .status(404)
        .send("No peer assessments were found for the requested assesser.")
    }

    res.json(response)
  } catch {
    res.status(500).send("Oops! Something went wrong.")
  }
}

const getPeerAssessmentsByAssessedId = async (req: Request, res: Response) => {
  try {
    const response = await peerAssessmentService.getByAssessedId(req.params.id)

    if (!response.length) {
      return res
        .status(404)
        .send("No peer assessments were found for the requested assessed.")
    }

    res.json(response)
  } catch {
    res.status(500).send("Oops! Something went wrong.")
  }
}

const calculateUsersGradesAverageOnCourseByCourseId = async (
  req: Request,
  res: Response
) => {
  try {
    const peerAssessments = await peerAssessmentService.getByCourseId(
      req.params.id
    )

    if (!peerAssessments.length) {
      return res
        .status(404)
        .send("No peer assessments were found for the requested course.")
    }

    // use userId's included in peerAssessments to find the corresponding user's data
    const usersIds = peerAssessments.map(({ assessedId }) => assessedId)
    const usersData = await userService.getSimple(usersIds)

    // collect student names into an object that can be indexed with userId
    let studentNames: { [key: string]: string } = {}
    if (Array.isArray(usersData)) {
      usersData.forEach((user) => {
        studentNames[user.id] = `${user.firstName} ${user.lastName}`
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
  } catch {
    res.status(500).send("Oops! Something went wrong.")
  }
}

export const peerAssessmentController = {
  getPeerAssessmentById,
  getAllPeerAssessments,
  createNewPeerAssessment,
  getPeerAssessmentsByAssesserId,
  getPeerAssessmentsByAssessedId,
  calculateUsersGradesAverageOnCourseByCourseId,
}
