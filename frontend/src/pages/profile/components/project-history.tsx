import {
  Flex,
  Text,
  TableContainer,
  Table,
  Thead,
  Tr,
  Th,
  Tbody,
  Td,
} from "@chakra-ui/react"
import { Link } from "@tanstack/react-router"

import { Tag } from "../../../components/tag"
import { ProjectHistory as _ProjectHistory } from "../../../types/profile"

export const ProjectHistory = ({
  projectHistory,
}: {
  projectHistory: _ProjectHistory[]
}) => {
  const border = "1px solid #E9ECEF"

  return (
    <Flex direction={"column"} pt={"20px"}>
      <Text color={"firma.shade"}>PROJECT HISTORY</Text>
      <TableContainer mt={"10px"}>
        <Table size={"sm"}>
          <Thead>
            <Tr bg={"#F8F9FA"} color={"#8385A4"} border={border} h={"40px"}>
              <Th>Project Name</Th>
              <Th border={border}>Role</Th>
              <Th>Start Date</Th>
              <Th border={border}>End Date</Th>
            </Tr>
          </Thead>
          <Tbody>
            {projectHistory.map(
              ({ id, projectName, role, startDate, endDate }) => {
                return (
                  <Tr key={projectName} bg={"white"} border={border}>
                    <Td _hover={{ color: "firma.main" }}>
                      <Link
                        to={"/projects/$projectId"}
                        params={{ projectId: id }}
                      >
                        {projectName}
                      </Link>
                    </Td>
                    <Td border={border}>{role}</Td>
                    <Td w={"125px"}>
                      <Tag text={startDate} />
                    </Td>
                    <Td w={"125px"} border={border}>
                      <Tag text={endDate} />
                    </Td>
                  </Tr>
                )
              }
            )}
          </Tbody>
        </Table>
      </TableContainer>
    </Flex>
  )
}
