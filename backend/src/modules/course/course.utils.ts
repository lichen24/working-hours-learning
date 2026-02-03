import { courseService } from "./course.service"

// Calculate the percentages of students on courses
const calculatePercentages = async () => {
  const counts = await courseService.getCountOfUsersOnCourse()
  // Filter only active courses
  const activeCounts = counts.filter((count) => count.isActive)

  let totalNumberOfStudents = 0
  for (const count of activeCounts) {
    totalNumberOfStudents += count.studentCount
  }

  const percentages = activeCounts.map((count) => ({
    courseName: count.courseName,
    percentage: (count.studentCount / totalNumberOfStudents) * 100,
    isActive: count.isActive,
  }))
  return percentages
}

export const courseUtils = { calculatePercentages }
