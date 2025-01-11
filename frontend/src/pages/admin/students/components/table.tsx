import {
  Box,
  Img,
  Table,
  Text,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  Checkbox,
  Flex,
} from "@chakra-ui/react"
import GraduateIcon from "../../../../assets/admin-graduate-icon.png"
import InspectIcon from "../../../../assets/admin-inspect-icon.png"
import { TableHead } from "../components/table-heading"

export const StudentTable = () => {
  return (
    <Box border="1px solid #EBEDF0">
      <Table variant="simple">
        <Thead bg="#F8F9FA" p="none">
          <Tr h="53px">
            <Th>
              <Checkbox size="md" defaultChecked disabled />
            </Th>
            <TableHead title="No" />
            <TableHead title="Name" icon />
            <TableHead title="Email address" />
            <TableHead title="Available For Project" icon />
            <TableHead title="Studying" />
            <TableHead title="Course" />
            <TableHead title="Graduated" />
            <TableHead title="Action" />
          </Tr>
        </Thead>
        <Tbody h="21px">
          {/* TODO  add student data from backend */}
          <Tr fontWeight="500">
            <Td>
              <Checkbox size="lg" />
            </Td>
            <Td>1</Td>
            <Td>Kristin Watson</Td>
            <Td>kristinwatson07@gmail.com</Td>
            <Td>Yes</Td>
            <Td>PTIVIS, 20, SEPM</Td>
            <Td maxW="220px">
              2Course (year)/optional studies/internship/thesis
            </Td>
            <Td>No</Td>
            <Td>
              <Flex gap="10px">
                <Img src={InspectIcon} alt="Inspect student icon" h="20px" />
                <Img src={GraduateIcon} alt="Graduate student icon" h="20px" />
              </Flex>
            </Td>
          </Tr>
        </Tbody>
      </Table>
      {/* TODO  add pagination */}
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
