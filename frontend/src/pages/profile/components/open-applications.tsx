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
import { DeleteConfirmationModal } from "./delete-confirmation-modal"
import { EditApplicationModal } from "./edit-application"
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
  const [applicationEdit, setApplicationEdit] = useState<Application | null>(
    null
  )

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
  const handleEdit = (application: Application) => {
    setApplicationEdit(application)
    setEditModalOpen(true)
  }

  const saveEdit = (updatedApplication: Application) => {
    setOpenApplications((prev) =>
      prev.map((app) =>
        app.id === updatedApplication.id ? updatedApplication : app
      )
    )
    setEditModalOpen(false)
  }
  const usedPriorities = openApplications.map((app) => app.priority)
  const rejectedApplications = openApplications.filter(
    (application) => application.status === "REJECTED"
  )
  return (
    <Flex direction={"column"} pt={"20px"} width={"100%"}>
      <Text color={"firma.shade"} fontSize="16px" fontWeight="500">
        OPEN APPLICATIONS
      </Text>
      {openApplications.length > 0 ? (
        <TableContainer mt={"15px"}>
          <Flex>
            <Table>
              <Thead>
                <Tr bg={"#F8F9FA"} height="60px">
                  <Td
                    color="firma.shade"
                    fontSize="15px"
                    fontWeight="medium"
                    border={border}
                    py="2"
                    pl="2"
                    width="25%"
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
                    width="25%"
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
                    width="25%"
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
                    width="25%"
                  >
                    Action
                  </Td>
                </Tr>
              </Thead>
              <Tbody>
                {openApplications.map((application) => (
                  <Tr
                    key={application.id}
                    bg={"white"}
                    border={border}
                    height="70px"
                  >
                    <Td
                      border={border}
                      py="2"
                      pl="2"
                      fontSize="15px"
                      minHeight="50px"
                    >
                      {new Date(application.appliedAt).toLocaleDateString(
                        "en-CA",
                        {
                          year: "numeric",
                          month: "2-digit",
                          day: "2-digit",
                        }
                      )}
                    </Td>
                    <Td border={border} py="2" pl="2" fontSize="15px">
                      <Link
                        to={`/projects/${application.project.id}`}
                        params={{ projectId: application.id }}
                      >
                        {application.project.name}
                      </Link>
                    </Td>
                    <Td py="2" pl="2" fontSize="15px">
                      {application.role.name}
                    </Td>
                    <Td border={border} py="2" pl="2">
                      {application.status === "REJECTED" && (
                        <Image
                          src={correct}
                          ml="17px"
                          boxSize="27px"
                          color="#EA3C3C"
                        />
                      )}

                      {application.status === "OPEN" && (
                        <>
                          <IconButton
                            aria-label={"Modify Application"}
                            icon={<EditIcon />}
                            bg={"transparent"}
                            border={"none"}
                            color={"firma.green"}
                            onClick={() => handleEdit(application)}
                            _hover={{
                              bg: "firma.green",
                              border: "none",
                              color: "white",
                            }}
                          />
                          <IconButton
                            aria-label={"Delete Application"}
                            icon={<DeleteIcon />}
                            onClick={() => handleDelete(application.id)}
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
                      {application.status === "ACCEPTED" && (
                        <Image
                          src={correct}
                          ml="19px"
                          boxSize="22px"
                          color="#EA3C3C"
                        />
                      )}
                    </Td>
                  </Tr>
                ))}
              </Tbody>
            </Table>
          </Flex>
        </TableContainer>
      ) : (
        <Text mt="20px" fontSize="18px">
          No application found for user
        </Text>
      )}

      <DeleteConfirmationModal
        isOpen={isDeleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        onConfirm={confirmDelete}
      />
      {applicationEdit && (
        <EditApplicationModal
          isOpen={isEditModalOpen}
          onClose={() => setEditModalOpen(false)}
          application={applicationEdit}
          onSave={saveEdit}
          usedPriorities={usedPriorities}
          // project={openApplications.map((application) => application.id)}
        />
      )}
      <Text color={"firma.shade"} mt="20px" fontSize="16px" fontWeight="500">
        PREVIOUS OPEN APPLICATIONS
      </Text>

      {rejectedApplications.length > 0 ? (
        <TableContainer mt={"15px"}>
          <Flex>
            <Table>
              <Thead>
                <Tr bg={"#F8F9FA"} height="60px">
                  <Td
                    color="firma.shade"
                    fontSize="15px"
                    fontWeight="medium"
                    border={border}
                    py="2"
                    pl="2"
                    width="25%"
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
                    width="25%"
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
                    width="25%"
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
                    width="25%"
                  >
                    Remarks
                  </Td>
                </Tr>
              </Thead>
              <Tbody>
                {rejectedApplications.map((application) => (
                  <Tr
                    key={application.id}
                    bg={"white"}
                    border={border}
                    height="70px"
                  >
                    <Td
                      border={border}
                      py="2"
                      pl="2"
                      fontSize="15px"
                      minHeight="50px"
                    >
                      {new Date(application.appliedAt).toLocaleDateString(
                        "en-CA",
                        {
                          year: "numeric",
                          month: "2-digit",
                          day: "2-digit",
                        }
                      )}
                    </Td>
                    <Td border={border} py="2" pl="2" fontSize="15px">
                      <Link
                        to={`/projects/${application.project.id}`}
                        params={{ projectId: application.id }}
                      >
                        {application.project.name}
                      </Link>
                    </Td>
                    <Td py="2" pl="2" fontSize="15px">
                      {application.role.name}
                    </Td>
                    <Td border={border} py="2" pl="6">
                      <Text color="#EA3C3C">Declined</Text>
                    </Td>
                  </Tr>
                ))}
              </Tbody>
            </Table>
          </Flex>
        </TableContainer>
      ) : (
        <Text mt="20px" fontSize="18px">
          No application found for user
        </Text>
      )}
    </Flex>
  )
}
