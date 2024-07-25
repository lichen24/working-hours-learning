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
import { Link } from "@tanstack/react-router"
import { useEffect, useState } from "react"
import { Tag } from "../../../components/tag"

export const CurrentProjects = () => {
  const [currentProjects, setCurrentProjects] = useState([])

  const getData = async () => {
    // const data = await fetchCurrentProjects()
    setCurrentProjects([]) // TODO - after backend is ready
  }

  useEffect(() => {
    getData()
  }, [])

  const border = "1px solid #E9ECEF"

  if (!currentProjects.length) {
    return (
      <Text mt={"10px"} color={"#8385A4"}>
        No current projects.
      </Text>
    )
  }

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
            {currentProjects.map(({ id, projectName, role, startDate }) => {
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
                    <Flex wrap={"wrap"} align={"center"}>
                      <Tag text={startDate} />
                    </Flex>
                  </Td>
                </Tr>
              )
            })}
          </Tbody>
        </Table>
      </TableContainer>
    </Flex>
  )
}
