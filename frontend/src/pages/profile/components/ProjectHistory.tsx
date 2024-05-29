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

// Data
import { fetchProjectHistory } from "../../../services/apiServices"

export const ProjectHistory: React.FC = () => {
  const [data, setData] = useState<
    {
      projectName: string
      projectId: string
      role: string
      startDate: string
      endDate: string
    }[]
  >([])

  useEffect(() => {
    const fetchData = async () => {
      // StudentId needed ?
      const projectHistory = await fetchProjectHistory("1")
      setData(projectHistory)
    }
    if (data.length === 0) {
      fetchData()
    }
  }, [])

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
            {data.map((project) => (
              <Tr key={project.projectName} bg={"white"} border={border}>
                <Td _hover={{ color: "firma.main" }}>
                  <Link to={`/projects/${project.projectId}`}>
                    {project.projectName}
                  </Link>
                </Td>
                <Td border={border}>{project.role}</Td>
                <Td w={"125px"}>
                  <Tag text={project.startDate} />
                </Td>
                <Td w={"125px"} border={border}>
                  <Tag text={project.endDate} />
                </Td>
              </Tr>
            ))}
          </Tbody>
        </Table>
      </TableContainer>
    </Flex>
  )
}
