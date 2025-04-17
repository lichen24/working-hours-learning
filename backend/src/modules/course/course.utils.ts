import { courseService } from "./course.service"

// Calculate the percentages of students on courses
const calculatePercentages = async () => {
  const counts = await courseService.getCountOfUsersOnCourse()
  let totalNumberOfStudents = 0

  counts.forEach((count) => {
    totalNumberOfStudents += count.studentCount
  })

  const percentages = counts.map((count) => ({
    courseName: count.courseName,
    percentage: (count.studentCount / totalNumberOfStudents) * 100,
  }))
  return percentages
}

export const courseUtils = { calculatePercentages }
