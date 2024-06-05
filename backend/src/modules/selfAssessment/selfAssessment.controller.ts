import { Request, Response } from "express"
import { z } from "zod"

import userService from "../users/user.service"
import { selfAssessmentService } from "./selfAssessment.service"
import { createSelfAssessment } from "./selfAssessment.validator"

const getSelfAssessmentById = async (req: Request, res: Response) => {
  try {
    const response = await selfAssessmentService.get(req.params.id)

    if (!response) {
      return res
        .status(404)
        .send("The requested self assessment could not be found.")
    }

    res.json(response)
  } catch {
    res.status(500).send("Oops! Something went wrong.")
  }
}

const getAllSelfAssessments = async (res: Response) => {
  try {
    const response = await selfAssessmentService.getAll()

    if (!response.length) {
      return res.status(404).send("No self assessment records were found.")
    }

    res.json(response)
  } catch {
    res.status(500).send("Oops! Something went wrong.")
  }
}

const createNewSelfAssessment = async (req: Request, res: Response) => {
  try {
    const body = req.body as z.infer<typeof createSelfAssessment>["body"]

    await selfAssessmentService.create(body)
    res.status(201).send("Successfully created new self assessment.")
  } catch {
    res.status(500).send("Oops! Something went wrong.")
  }
}

const getSelfAssessmentsByUserId = async (req: Request, res: Response) => {
  try {
    const response = await selfAssessmentService.getByUserId(req.params.id)

    if (!response.length) {
      return res
        .status(404)
        .send("No self assessments were found for the requested user.")
    }

    res.json(response)
  } catch {
    res.status(500).send("Oops! Something went wrong.")
  }
}

const getSelfAssessmentsByCourseId = async (req: Request, res: Response) => {
  try {
    const response = await selfAssessmentService.getByCourseId(req.params.id)

    if (!response.length) {
      return res
        .status(404)
        .send("No self assessments were found for the requested course.")
    }

    res.json(response)
  } catch {
    res.status(500).send("Oops! Something went wrong.")
  }
}

const getSelfAssessmentsByProjectId = async (req: Request, res: Response) => {
  try {
    const response = await selfAssessmentService.getByProjectId(req.params.id)

    if (!response.length) {
      return res
        .status(404)
        .send("No self assessments were found for the requested project.")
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
    const selfAssessments = await selfAssessmentService.getByCourseId(
      req.params.id
    )

    if (!selfAssessments.length) {
      return res
        .status(404)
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
  } catch {
    res.status(500).send("Oops! Something went wrong.")
  }
}

export const selfAssessmentController = {
  getSelfAssessmentById,
  getAllSelfAssessments,
  createNewSelfAssessment,
  getSelfAssessmentsByUserId,
  getSelfAssessmentsByCourseId,
  getSelfAssessmentsByProjectId,
  calculateUsersGradesAverageOnCourseByCourseId,
}
