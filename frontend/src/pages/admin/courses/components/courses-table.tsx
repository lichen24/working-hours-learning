import InspectIcon from "@/assets/admin-inspect-icon.png"
import { Course, CourseUsersCount } from "@/types/course/response"
import {
  IconButton,
  Img,
  Table,
  Tag,
  Tbody,
  Td,
  Thead,
  Tr,
} from "@chakra-ui/react"
import { Link } from "@tanstack/react-router"

interface CourseTableProps {
  courses: Course[]
  participants: CourseUsersCount[]
}

export const CourseTable = ({ courses, participants }: CourseTableProps) => {
  let no = 0

  return (
    <Table marginTop="10px">
      <Thead
        border="1px"
        bgColor="#F8F9FA"
        borderColor="#EBEDF0"
        fontWeight={400}
        fontSize="14px"
        color="#847B8B"
      >
        <Tr>
          <Td>No</Td>
          <Td>Name</Td>
          <Td>Teacher</Td>
          <Td>Required hours</Td>
          <Td>Participants</Td>
          <Td>Internship</Td>
          <Td>Course status</Td>
          <Td>Action</Td>
        </Tr>
      </Thead>
      <Tbody fontWeight={400} fontSize="14px">
        {courses.map((course) => {
          no += 1
          return (
            <Tr key={course.id}>
              <Td>{no}</Td>
              <Td>{course.name}</Td>
              <Td>TODO</Td>
              <Td>{course.requiredHours}h</Td>
              <Td>
                {
                  participants.find((p) => p.courseId === course.id)
                    ?.studentCount
                }
              </Td>
              <Td>
                {
                  <Tag
                    bgColor={course.isInternship ? "#CCFFD4" : "#FFB4B4"}
                    color={course.isInternship ? "#2F953F" : "#EA3C3C"}
                    border="1px"
                    borderRadius="150px"
                    borderColor={course.isInternship ? "#2F953F" : "#EA3C3C"}
                    w="132px"
                    h="37px"
                    py="8px"
                    px="24px"
                    justifyContent="center"
                  >
                    {course.isInternship ? "Yes" : "No"}
                  </Tag>
                }
              </Td>
              <Td>
                {
                  <Tag
                    w="132px"
                    h="37px"
                    bg="#FFEECC"
                    border="1px"
                    borderColor="#DE9E21"
                    borderRadius="150px"
                    py="8px"
                    px="24px"
                    justifyContent="center"
                    color="#DE9E21"
                  >
                    TODO
                  </Tag>
                }
              </Td>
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
            </Tr>
          )
        })}
      </Tbody>
    </Table>
  )
}
