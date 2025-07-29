import InspectIcon from "@/assets/admin-inspect-icon.png"
import { CourseStatus } from "@/types/course/enums"
import type { Course, CourseUsersCount } from "@/types/course/response"
import { Flex, IconButton, Img, Td, Tr } from "@chakra-ui/react"
import { Link } from "@tanstack/react-router"
import { CourseStatusTag } from "./course-status-tag"

interface CourseProps {
  course: Course[]
  participants: CourseUsersCount[]
}

export const CourseContents = ({ course, participants }: CourseProps) => {
  return (
    <>
      {course.map((course, index) => (
        <Tr key={course.id}>
          <Td>{index + 1}</Td>
          <Td>{course.name}</Td>
          <Td>{course.requiredHours}</Td>
          <Td>
            {participants.find((p) => p.courseId === course.id)?.studentCount}
          </Td>
          <Td>
            {/*Currently fallback implementation waiting for backend */}
            {course.endDate! < new Date().toISOString() ? (
              <CourseStatusTag status={CourseStatus.COMPLETED} />
            ) : (
              <CourseStatusTag status={CourseStatus.ONGOING} />
            )}
          </Td>
          <Flex gap={1} alignItems="center">
            <Td>
              <Link to={`${course.id}`}>
                <IconButton
                  aria-label="View Course"
                  size="sm"
                  variant="outline"
                  border="none"
                  color="#2B2E48"
                  _hover={{ bg: "transparent" }}
                  _focus={{
                    bg: "transparent",
                    boxShadow: "none",
                    outline: "none",
                  }}
                  _active={{
                    bg: "transparent",
                    boxShadow: "none",
                    outline: "none",
                  }}
                  icon={
                    <Img
                      src={InspectIcon}
                      alt="Inspect course icon"
                      h="20px"
                      w="20px"
                    />
                  }
                />
              </Link>
            </Td>
          </Flex>
        </Tr>
      ))}
    </>
  )
}
