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
  Checkbox,
} from "@chakra-ui/react"
import GraduateIcon from "../../../../assets/admin-graduate-icon.png"
import InspectIcon from "../../../../assets/admin-inspect-icon.png"
import {
  ActiveStudentsHeaders,
  GraduatedStudentsHeaders,
} from "./table-header.tsx"

export const ActiveStudentTable = () => {
  return (
    <Box border="1px solid #EBEDF0">
      <Table variant="simple" gap="5px">
        <Thead bg="#F8F9FA" p="none">
          <Tr>
            <ActiveStudentsHeaders />
          </Tr>
        </Thead>
        <Tbody h="21px">
          <Tr fontWeight="500" color="#667085">
            <Td>
              <Checkbox />
            </Td>
            <Td>-</Td>
            <Td>-</Td>
            <Td>-</Td>
            <Td>-</Td>
            <Td>-</Td>
            <Td>-</Td>
            <Td>-</Td>
            <Td>
              <Flex gap="10px">
                <Img src={InspectIcon} alt="Inspect student icon" h="20px" />
                <Img src={GraduateIcon} alt="Graduate student icon" h="20px" />
              </Flex>
            </Td>
          </Tr>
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

export const GraduatedStudentTable = () => {
  return (
    <Box border="1px solid #EBEDF0">
      <Table variant="simple" gap="5px">
        <Thead bg="#F8F9FA" p="none">
          <Tr>
            <GraduatedStudentsHeaders />
          </Tr>
        </Thead>
        <Tbody h="21px">
          <Tr fontWeight="500" color="#667085">
            <Td>-</Td>
            <Td>-</Td>
            <Td>-</Td>
            <Td>-</Td>
            <Td>-</Td>
          </Tr>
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
