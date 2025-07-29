import { Route } from "@/routes/admin/courses/$courseId"
import { CourseStatus } from "@/types/course/enums"
import { CourseStudent } from "@/types/course/response"
import { Box, Table, Tbody, Td, Text, Thead, Tr } from "@chakra-ui/react"
import { CourseStatusTag } from "./course-status-tag"

const StudentsOnCourse = ({ ...student }: CourseStudent) => {
  return (
    <Tr>
      <Td border="1px" borderColor="#E9ECEF">
        {student.name}
      </Td>
      <Td border="1px" borderColor="#E9ECEF">
        -
      </Td>
    </Tr>
  )
}

export const DescriptionBox = () => {
  const course = Route.useLoaderData()
  const date = new Date().toISOString()

  if (course.course.endDate! < date) {
    course.course.status = CourseStatus.COMPLETED
  } else {
    course.course.status = CourseStatus.ONGOING
  }
  return (
    <Box border="1px" borderColor="#E9ECEF" w="100%">
      <Text color="#8385A4" fontWeight={500} fontSize="16px" m="25px">
        COURSE DESCRIPTION
      </Text>

      <Text m="25px">{course.course.name}</Text>

      <Text
        color="#8385A4"
        fontWeight={500}
        fontSize="16px"
        marginTop="25px"
        mx="25px"
        marginBottom="10px"
      >
        COURSE STATUS
      </Text>

      <CourseStatusTag status={course.course.status} mx="25px" />

      <Text
        color="#8385A4"
        fontWeight={500}
        fontSize="16px"
        marginTop="25px"
        mx="25px"
      >
        REQUIRED HOURS:
      </Text>

      <Table mx="25px" w="402px" marginBottom="40px">
        <Tbody>
          <Tr bg="#F8F9FA">
            <Td border="1px" borderColor="#E9ECEF" w="50%" fontWeight={500}>
              HOURS
            </Td>
            <Td border="1px" borderColor="#E9ECEF" fontWeight={500}>
              {course.course.requiredHours}
            </Td>
          </Tr>
        </Tbody>
      </Table>

      <Text
        color="#8385A4"
        fontWeight={500}
        fontSize="16px"
        marginTop="25px"
        mx="25px"
      >
        PARTICIPANTS:
      </Text>

      <Table mx="25px" color="#8385A4" maxW={{ sm: "500px", "2xl": "624px" }}>
        <Thead bg="#F8F9FA">
          <Tr>
            <Td border="1px" borderColor="#E9ECEF" w="33%">
              PARTICIPANT
            </Td>
            <Td border="1px" borderColor="#E9ECEF" w="33%">
              HOURS COMPLETED
            </Td>
          </Tr>
        </Thead>
        <Tbody>
          {course.course.studentsOnCourse.map((t) => (
            <StudentsOnCourse name={t.name} key={t.name} />
          ))}
        </Tbody>
      </Table>
    </Box>
  )
}
