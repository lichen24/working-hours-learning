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
  IconButton,
} from "@chakra-ui/react"
import { EditIcon, DeleteIcon } from "@chakra-ui/icons"

import { Link } from "@tanstack/react-router"
import { fetchOpenApplications } from "../../../services/apiServices"

export const OpenApplications: React.FC = () => {
  const [data, setData] = useState<
    {
      projectName: string
      projectId: string
      role: string
      appliedDate: string
      applicationId: string
    }[]
  >([])

  useEffect(() => {
    const fetchData = async () => {
      // StudentId needed ?
      const OpenApplications = await fetchOpenApplications("1")
      setData(OpenApplications)
    }
    if (data.length === 0) {
      fetchData()
    }
  }, [])

  const border = "1px solid #E9ECEF"

  return (
    <Flex direction={"column"} pt={"20px"}>
      <Text color={"firma.shade"}>OPEN APPLICATIONS</Text>

      <TableContainer mt={"10px"}>
        <Table size={"sm"}>
          <Thead>
            <Tr bg={"#F8F9FA"} color={"#8385A4"} border={border} h={"40px"}>
              <Th>Project Name</Th>
              <Th border={border}>Applied</Th>
              <Th>Role</Th>
              <Th border={border}>Action</Th>
            </Tr>
          </Thead>
          <Tbody>
            {data.map((project) => (
              <Tr key={project.projectName} bg={"white"} border={border}>
                <Td border={border} _hover={{ color: "firma.main" }}>
                  <Link to={`/projects/${project.projectId}`}>
                    {project.projectName}
                  </Link>
                </Td>
                <Td>{project.appliedDate}</Td>
                <Td border={border}>{project.role}</Td>
                <Td border={border} w={"125px"}>
                  <IconButton
                    aria-label={"Modify Application"}
                    icon={<EditIcon />}
                    bg={"transparent"}
                    border={"none"}
                    color={"firma.green"}
                    _hover={{
                      bg: "firma.green",
                      border: "1px solid green",
                      color: "white",
                    }}
                  />

                  <IconButton
                    aria-label={"Delete Application"}
                    icon={<DeleteIcon />}
                    bg={"transparent"}
                    border={"none"}
                    color={"firma.red"}
                    _hover={{
                      bg: "firma.red",
                      border: "1px solid red",
                      color: "white",
                    }}
                  />
                </Td>
              </Tr>
            ))}
          </Tbody>
        </Table>
      </TableContainer>
    </Flex>
  )
}
