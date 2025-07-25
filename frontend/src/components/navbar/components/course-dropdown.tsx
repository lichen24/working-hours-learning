import { Course, UsersCourses } from "@/types/course/response"
import { Select } from "@chakra-ui/react"

interface Props {
  courses: Course[]
  usersCourses: UsersCourses[]
  selectedCourseId: string
  setSelectedCourseId: (id: string) => void
}

export const CourseDropDown = ({
  courses,
  usersCourses,
  selectedCourseId,
  setSelectedCourseId,
}: Props) => {
  return (
    <Select
      placeholder="Select a course"
      value={selectedCourseId}
      onChange={(e) => setSelectedCourseId(e.target.value)}
      width="300px"
      mb="20px"
    >
      {courses
        .filter(
          (course) => !usersCourses.some((uc) => uc.course.id === course.id)
        )
        .map((course) => (
          <option key={course.id} value={course.id}>
            {course.name}
          </option>
        ))}
    </Select>
  )
}
