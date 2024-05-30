import { useEffect, useState } from "react"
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
import { Tag } from "../../../components/Tag"
import { Link } from "@tanstack/react-router"

import { fetchCurrentProjects } from "../../../services/apiServices"

export const CurrentProjects: React.FC = () => {
  const [projectHistory, setProjectHistory] = useState<
    {
      projectName: string
      projectId: string
      role: string
      startDate: string
    }[]
  >([])

  useEffect(() => {
    const fetchData = async () => {
      // Fetch the projectHistory
      const projectHistory = await fetchCurrentProjects("1")
      setProjectHistory(projectHistory)
    }
    if (projectHistory.length === 0) {
      fetchData()
    }
  }, [])

  const border = "1px solid #E9ECEF"

  return (
    <Flex direction={"column"} pt={"20px"}>
      <Text color={"firma.shade"}>CURRENT PROJECTS</Text>

      <TableContainer mt={"10px"}>
        <Table size={"sm"}>
          <Thead>
            <Tr bg={"#F8F9FA"} color={"#8385A4"} border={border} h={"40px"}>
              <Th>Project Name</Th>
              <Th border={border}>Role</Th>
              <Th>Start Date</Th>
            </Tr>
          </Thead>
          <Tbody>
            {projectHistory.map((project) => (
              <Tr key={project.projectName} bg={"white"} border={border}>
                <Td _hover={{ color: "firma.main" }}>
                  <Link to={`/projects/${project.projectId}`}>
                    {project.projectName}
                  </Link>
                </Td>
                <Td border={border}>{project.role}</Td>
                <Td w={"125px"}>
                  <Flex wrap={"wrap"} align={"center"}>
                    <Tag text={project.startDate} />
                  </Flex>
                </Td>
              </Tr>
            ))}
          </Tbody>
        </Table>
      </TableContainer>
    </Flex>
  )
}
