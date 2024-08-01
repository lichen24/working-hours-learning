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

export const OpenApplications = () => {
  const border = "1px solid #E9ECEF"
  const [openApplications, setOpenApplications] = useState([])

  const getData = () => {
    // const data = await fetchOpenApplications()
    setOpenApplications([]) // TODO - after backend is ready
  }

  useEffect(() => {
    getData()
  }, [])

  if (!openApplications.length) {
    return (
      <Text mt={"10px"} color={"#8385A4"}>
        No open applications.
      </Text>
    )
  }

  return (
    <Flex direction={"column"} pt={"20px"}>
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
            {openApplications.map(({ id, appliedDate, projectName, role }) => {
              return (
                <Tr key={projectName} bg={"white"} border={border}>
                  <Td border={border} _hover={{ color: "firma.main" }}>
                    <Link
                      to={"/projects/$projectId"}
                      params={{ projectId: id }}
                    >
                      {projectName}
                    </Link>
                  </Td>

                  <Td border={border}>{role}</Td>

                  <Td w={"125px"}>
                    <Tag text={appliedDate} />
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
              )
            })}
          </Tbody>
        </Table>
      </TableContainer>
    </Flex>
  )
}
