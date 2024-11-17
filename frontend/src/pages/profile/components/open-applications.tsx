import { DeleteIcon, EditIcon } from "@chakra-ui/icons"
import { Image, IconButton } from "@chakra-ui/react"
import {
  Flex,
  Table,
  TableContainer,
  Tbody,
  Td,
  Text,
  Thead,
  Tr,
} from "@chakra-ui/react"
import { Link } from "@tanstack/react-router"
import { useEffect, useState } from "react"
import { Route } from "../../../routes/_auth/profile.$profileId/index"
import {
  fetchApplication,
  deleteApplication,
} from "../../../services/api-services"
import { EditApplicationPopup } from "./edit-application"
import { DeleteConfirmationModal } from "./delete-confirmation-modal"
import incorrect from "../../../assets/iconizer-close-circle.svg"
import correct from "../../../assets/iconizer-correct.svg"

interface Application {
  id: string
  status: string
  body: string
  priority: number
  appliedAt: Date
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
  const [isDeleteModalOpen, setDeleteModalOpen] = useState(false)
  const [applicationDelete, setApplicationDelete] = useState<string | null>(
    null
  )
  const [isEditModalOpen, setEditModalOpen] = useState(false)

  useEffect(() => {
    const loadApplications = async () => {
      try {
        const applications = await fetchApplication(user.id)
        setOpenApplications(applications)
      } catch (error) {
        console.error(error)
      }
    }

    loadApplications()
  }, [user.id])

  const handleDelete = (id: string) => {
    setApplicationDelete(id)
    setDeleteModalOpen(true)
  }

  const confirmDelete = async () => {
    if (applicationDelete) {
      try {
        await deleteApplication(applicationDelete)
        setOpenApplications((prev) =>
          prev.filter((app) => app.id !== applicationDelete)
        )
      } catch (error) {
        console.error("Failed to delete application:", error)
      } finally {
        setDeleteModalOpen(false)
        setApplicationDelete(null)
      }
    }
  }

  return (
    <Flex direction={"column"} pt={"20px"} width={"100%"}>
      <Text color={"firma.shade"}>OPEN APPLICATIONS</Text>
      <TableContainer mt={"15px"}>
        <Flex>
          <Table>
            <Thead>
              <Tr bg={"#F8F9FA"}>
                <Td
                  color="firma.shade"
                  fontSize="15px"
                  fontWeight="medium"
                  border={border}
                  py="2"
                  pl="2"
                >
                  Applied
                </Td>
                <Td
                  color="firma.shade"
                  fontSize="15px"
                  fontWeight="medium"
                  border={border}
                  py="2"
                  pl="2"
                >
                  <Text>Project Name</Text>
                </Td>
                <Td
                  color="firma.shade"
                  fontSize="15px"
                  fontWeight="medium"
                  border={border}
                  py="2"
                  pl="2"
                >
                  Role
                </Td>
                <Td
                  color="firma.shade"
                  fontSize="15px"
                  fontWeight="medium"
                  border={border}
                  py="2"
                  pl="2"
                >
                  Action
                </Td>
              </Tr>
            </Thead>
            <Tbody>
              {openApplications.map(
                ({ id, appliedAt, project, role, status }) => (
                  <Tr key={id} bg={"white"} border={border}>
                    <Td border={border} py="2" pl="2" fontSize="15px">
                      {new Date(appliedAt).toLocaleDateString("en-CA", {
                        year: "numeric",
                        month: "2-digit",
                        day: "2-digit",
                      })}{" "}
                      at{" "}
                      {new Date(appliedAt)
                        .toLocaleTimeString("en-US", {
                          hour: "numeric",
                          minute: "2-digit",
                        })
                        .replace(" ", "")
                        .toLowerCase()}
                    </Td>
                    <Td border={border} py="2" pl="2" fontSize="15px">
                      <Link
                        to={`/projects/${project.id}`}
                        params={{ projectId: id }}
                      >
                        {project.name} {project.id}
                      </Link>
                    </Td>
                    <Td py="2" pl="2" fontSize="15px">
                      {" "}
                      {role.name}
                    </Td>
                    <Td border={border} py="2" pl="2">
                      {/* {status === "REJECTED" && (
                        <Image src={incorrect} boxSize="20px" color="#EA3C3C" />
                      )} */}
                      {status === "REJECTED" && (
                        <>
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
                            onClick={() => handleDelete(id)}
                            bg={"transparent"}
                            border={"none"}
                            color={"firma.red"}
                            _hover={{
                              bg: "firma.red",
                              border: "none",
                              color: "white",
                            }}
                          />
                        </>
                      )}
                      {status === "ACCEPTED" && (
                        <Image src={correct} boxSize="20px" color="#EA3C3C" />
                      )}
                    </Td>
                  </Tr>
                )
              )}
            </Tbody>
          </Table>
        </Flex>
      </TableContainer>
      <DeleteConfirmationModal
        isOpen={isDeleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        onConfirm={confirmDelete}
      />
      {/* <EditApplicationPopup
        isOpen={isEditModalOpen}
        onClose={() => setEditModalOpen(false)}
        application={applicationToEdit || {}}
        onSave={saveApplicationChanges}
      /> */}
    </Flex>
  )
}
