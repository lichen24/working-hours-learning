import type { Request, Response } from "express"
import { StatusCodes } from "http-status-codes"
import { applicationService } from "../application/application.service"
import { courseService } from "../course/course.service"
import { notesService } from "../note/note.service"
import { projectService } from "../project/project.service"
import { studentProfileService } from "../user/studentProfile/studentProfile.service"
import { userService } from "../user/user.service"
import type { studentData } from "./statistics.types"

// Get Admin Dashboard Data
const getDashboardStatistics = async (_req: Request, res: Response) => {
  const counts = await userService.getAdminDashboardData()

  const openApplicationCount =
    await applicationService.getCountOfOpenApplications()

  const countOfOpenPositionsWithMembers =
    await projectService.getCountOfOpenPositions()

  const getCountOfProjects = await projectService.getCountOfProjects()

  let vacancies = 0

  countOfOpenPositionsWithMembers.totalPositions.map((t) => {
    vacancies += t.count
  })
  vacancies -= countOfOpenPositionsWithMembers.countOfFilledPositions

  const sortedCountOfProjects = getCountOfProjects.projectsByStatus.reduce(
    (acc, item) => {
      acc[item.status] = item._count.id
      return acc
    },
    {} as Record<string, number>
  )

  const response = {
    projects: {
      ...sortedCountOfProjects,
      total: getCountOfProjects.countOfProjects,
    },
    availability: {
      available: counts.available,
      unavailable: counts.unavailable,
    },
    staff: {
      intern: counts.intern,
      openApplicationCount,
      vacancies,
    },
  }

  res.status(StatusCodes.OK).json(response)
}

// Get Admin Resource page data
const getResourcePageData = async (_req: Request, res: Response) => {
  const applicationsForEachCourse =
    await courseService.getStudentsApplicationForCourses()
  const listOfCourses: string[] = []
  const courseWiseData = await Promise.all(
    applicationsForEachCourse.map(async (t) => {
      listOfCourses.push(t.name)
      const response = {
        courseId: t.id,
        name: t.name,
        students: await Promise.all(
          t.coursesOnStudent.map(async (student) => ({
            id: student.student.id,
            name: `${student.student.firstName} ${student.student.lastName}`,
            enrollmentYear: student.student.studentProfile?.enrollmentYear,
            applications:
              await applicationService.getApplicationsByUserIdSimplified({
                applicantId: student.student.id,
                courseId: t.id,
              }),
            projects: (
              await projectService.getProjectByUserIdSimplified({
                userId: student.student.id,
              })
            ).map((project) => ({
              id: project.project.id,
              name: project.project.name,
            })),
            note: await notesService.getLatestNote({
              userTarget: student.student.id,
            }),
          }))
        ),
      }
      return response
    })
  )

  const enrollmentYears = await studentProfileService.getYearlyStatistics()
  const listOfEnrollmentYears: string[] = []

  const yearWiseData = await Promise.all(
    enrollmentYears.map((enrollmentYear) => {
      listOfEnrollmentYears.push(String(enrollmentYear.enrollmentYear))
      const listOfStudents: studentData[] = []
      courseWiseData.map((course) => {
        course.students.map((student) => {
          if (student.enrollmentYear === enrollmentYear.enrollmentYear) {
            listOfStudents.push({
              id: student.id,
              name: student.name,
              applications: student.applications,
              projects: student.projects,
              course: {
                id: course.courseId,
                name: course.name,
              },
              note: student.note,
            })
          }
        })
      })
      const response = {
        name: enrollmentYear.enrollmentYear,
        students: listOfStudents,
      }
      return response
    })
  )

  const response = {
    courseWise: {
      data: courseWiseData,
      courses: listOfCourses,
    },
    yearWise: { data: yearWiseData, enrollmentYears: listOfEnrollmentYears },
  }

  res.status(StatusCodes.OK).json(response)
}

export const statisticsController = {
  getDashboardStatistics,
  getResourcePageData,
}
