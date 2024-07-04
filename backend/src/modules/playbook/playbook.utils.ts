import { StatusCodes } from "http-status-codes"
import { Request, Response } from "express"
import { Semester } from "@prisma/client"
import { RequestError } from "../../utils/errors"
import client from "../../db/prisma"

/**
 * Function to get student's course information
 *
 * @returns course's ID and if the course is an internship
 */
const getCourseInfoForStudent = async (req: Request, res: Response) => {
  const userId = req.user!.userId

  const studentsCourses = await getStudentsCourses(userId)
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

export const playbookUtils = {
  getCourseInfoForStudent,
  getSemesterFromMonth,
}
