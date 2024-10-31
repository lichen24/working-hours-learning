import { DeleteIcon, EditIcon } from "@chakra-ui/icons"
import {
  Flex,
  IconButton,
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
import axios from "axios"
import { Route } from "../../../routes/_auth/profile.$profileId/index"

interface Application {
  id: string
  priority: number
  status: string
  body: string
  appliedAt: string
  applicant: {
    id: string
    firstName: string
    lastName: string
    email: string
    bio: string
  }
  project: {
    id: string
    name: string
  }
  role: {
    id: string
    name: string
    type: string
  }
}

export const OpenApplications = () => {
  const user = Route.useLoaderData()
  const border = "1px solid #E9ECEF"
  const [openApplications, setOpenApplications] = useState<Application[]>([])

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const response = await axios.get(
          `http://localhost:3001/api/v1/application/user/${user.id}`
        )
        console.log(response.data)
        setOpenApplications(response.data)
      } catch (error) {
        console.error("Error fetching applications:", error)
      }
    }

    fetchApplications()
  }, [user.id])

  return (
    <Flex direction={"column"} pt={"20px"}>
      <Text>{openApplications.length}</Text>
      <Text>{user.id}</Text>
      <Text color={"firma.shade"}>OPEN APPLICATIONS</Text>
      <TableContainer mt={"10px"}>
        <Table size={"sm"}>
          <Thead>
            <Tr bg={"#F8F9FA"} color={"#8385A4"} border={border} h={"40px"}>
              <Th>Project Name</Th>
              <Th border={border}>Role</Th>
              <Th>Applied</Th>
              <Th border={border}>Action</Th>
            </Tr>
          </Thead>
          <Tbody>
            {openApplications.map(({ id, appliedAt, project, role }) => (
              <Tr key={id} bg={"white"} border={border}>
                <Td border={border} _hover={{ color: "firma.main" }}>
                  <Link
                    to={`/projects/${project.id}`}
                    params={{ projectId: id }}
                  >
                    {project.name}
                  </Link>
                </Td>
                <Td border={border}>{role.name}</Td>
                <Td w={"125px"}>
                  <Tag text={new Date(appliedAt).toLocaleDateString()} />
                </Td>
                <Td border={border} w={"125px"}>
                  <IconButton
                    aria-label={"Modify Application"}
                    icon={<EditIcon />}
                    bg={"transparent"}
                    border={"none"}
                    color={"firma.green"}
                    _hover={{
                      bg: "firma.green",
                      border: "none",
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
                      border: "none",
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
