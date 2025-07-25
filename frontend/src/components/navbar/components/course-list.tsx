import { UsersCourses } from "@/types/course/response"
import {
  Flex,
  Table,
  TableContainer,
  Tbody,
  Td,
  Text,
  Th,
  Thead,
  Tr,
} from "@chakra-ui/react"

interface Props {
  usersCourses: UsersCourses[]
}

export const UsersCourseList = ({ usersCourses }: Props) => {
  return (
    <Flex>
      <TableContainer mt={"10px"}>
        <Table size={"ml"}>
          <Thead>
            <Tr bg={"firma.main"} border={"1px solid #E9ECEF"} h={"40px"}>
              <Th
                fontSize={"16px"}
                textTransform={"inherit"}
                textAlign={"center"}
                color={"firma.whiteBg"}
              >
                Course name
              </Th>
            </Tr>
          </Thead>
          <Tbody>
            {usersCourses
              .sort((a, b) => a.course.priorityIndex - b.course.priorityIndex)
              .map(({ course }) => (
                <Tr
                  key={course.id}
                  border={"2px solid #E9ECEF"}
                  textAlign={"left"}
                >
                  <Td px="20px" py="5px">
                    <Text>{course.name}</Text>
                  </Td>
                </Tr>
              ))}
          </Tbody>
        </Table>
      </TableContainer>
    </Flex>
  )
}
