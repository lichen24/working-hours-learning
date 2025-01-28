import {
  Box,
  Img,
  Table,
  Text,
  Thead,
  Tbody,
  Tr,
  Td,
  Flex,
} from "@chakra-ui/react"
import {
  ActiveStudentsHeaders,
  GraduatedStudentsHeaders,
} from "./table-header.tsx"
import {
  StudentsTableContent,
  GraduatedStudentsTableContent,
} from "./table-contents.tsx"

interface Props {
  active: string
}

export const StudentTable = ({ active }: Props) => {
  return (
    <Box border="1px solid #EBEDF0">
      <Table variant="simple" gap="5px">
        <Thead bg="#F8F9FA" p="none">
          {active === "Active Students" ? (
            <ActiveStudentsHeaders />
          ) : active === "Inactive Students" ? (
            <ActiveStudentsHeaders />
          ) : (
            <GraduatedStudentsHeaders />
          )}
        </Thead>
        <Tbody h="21px">
          {active === "Active Students" ? (
            <StudentsTableContent studentStatus="ACTIVE" />
          ) : active === "Inactive Students" ? (
            <StudentsTableContent studentStatus="INACTIVE" />
          ) : (
            <GraduatedStudentsTableContent />
          )}
        </Tbody>
      </Table>

      <Flex
        w="95%"
        h="70px"
        alignItems="center"
        justifyContent="space-between"
        m="auto"
        fontWeight="500"
        color="#667085"
      >
        <Box>
          <Text>Showing ... from ...</Text>
        </Box>
        <Box>
          <Text>Paginator</Text>
        </Box>
      </Flex>
    </Box>
  )
}
