import { applicationAPI } from "@/services/API/application"
import { ApplicationUpdatePayload } from "@/types/application/request"
import { Application } from "@/types/application/response"
import { displayErrorToast } from "@/utils/toast-manager"
import { DeleteIcon, EditIcon } from "@chakra-ui/icons"
import {
  Flex,
  IconButton,
  Image,
  Table,
  TableContainer,
  Tbody,
  Td,
  Text,
  Thead,
  Tr,
} from "@chakra-ui/react"
import { useQuery, useQueryClient } from "@tanstack/react-query"
import { Link } from "@tanstack/react-router"
import { useState } from "react"
import declined from "../../../assets/iconizer-close-circle.svg"
import correct from "../../../assets/iconizer-correct.svg"
import { Route } from "../../../routes/_auth/profile.$profileId/index"
import { DeleteConfirmationModal } from "./delete-confirmation-modal"
import { EditApplicationModal } from "./edit-application"

const applicationQuery = (userId: string) => ({
  queryKey: ["applications", userId],
  queryFn: () => applicationAPI.getByUserId(userId),
})

export const OpenApplications = () => {
  const { user } = Route.useLoaderData()
  const queryClient = useQueryClient()

  const { data: applications } = useQuery<Application[]>(
    applicationQuery(user.id)
  )
  const allApplications = applications ?? []

  const [isDeleteModalOpen, setDeleteModalOpen] = useState(false)
  const [applicationDelete, setApplicationDelete] = useState<string | null>(
    null
  )
  const [isEditModalOpen, setEditModalOpen] = useState(false)
  const [applicationEdit, setApplicationEdit] = useState<Application | null>(
    null
  )

  const handleDelete = (id: string) => {
    setApplicationDelete(id)
    setDeleteModalOpen(true)
  }

  const confirmDelete = async () => {
    if (applicationDelete) {
      try {
        await applicationAPI.deleteById(applicationDelete)

        queryClient.invalidateQueries({
          queryKey: ["applications"],
        })
      } catch (error) {
        displayErrorToast(error, null)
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

  const saveEdit = async (
    id: string,
    updatedApplication: ApplicationUpdatePayload
  ) => {
    await applicationAPI.updateById(id, updatedApplication)

    queryClient.invalidateQueries({
      queryKey: ["applications"],
    })

    setEditModalOpen(false)
  }

  const rejectedApplications = allApplications.filter(
    (application) => application.status === "REJECTED"
  )

  const openApplications = allApplications.filter(
    (application) => application.status === "OPEN"
  )

  const acceptedApplications = allApplications.filter(
    (application) => application.status === "ACCEPTED"
  )

  const usedPriorities = openApplications.map((app) => app.priority)

  const border = "1px solid #E9ECEF"

  return (
    <Flex direction={"column"} pt={"20px"} width={"100%"}>
      <Text color={"firma.shade"} fontSize="16px" fontWeight="500">
        OPEN APPLICATIONS
      </Text>
      {openApplications.length > 0 ? (
        <TableContainer mt={"15px"}>
          <Flex>
            <Table fontWeight="medium">
              <Thead>
                <Tr bg={"#ECECEC"} h="3rem">
                  <Td
                    color="firma.shade"
                    fontSize="15px"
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
                    border={border}
                    py="2"
                    pl="2"
                    width="25%"
                  >
                    Action
                  </Td>
                </Tr>
              </Thead>
              <Tbody bg="gray.50">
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
                        to={"/projects/$projectId"}
                        params={{ projectId: application.project.id }}
                      >
                        {application.project.name}
                      </Link>
                    </Td>
                    <Td py="2" pl="2" fontSize="15px">
                      {application.role.name}
                    </Td>
                    <Td border={border} py="2" pl="2">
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
        PREVIOUS APPLICATIONS
      </Text>

      {rejectedApplications.length > 0 || acceptedApplications.length > 0 ? (
        <TableContainer mt={"15px"}>
          <Flex>
            <Table fontWeight="medium">
              <Thead>
                <Tr bg={"#ECECEC"} h="3rem">
                  <Td
                    color="firma.shade"
                    fontSize="15px"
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
                        to={"/projects/$projectId"}
                        params={{ projectId: application.project.id }}
                      >
                        {application.project.name}
                      </Link>
                    </Td>
                    <Td py="2" pl="2" fontSize="15px">
                      {application.role.name}
                    </Td>
                    <Td border={border} py="2" pl="6">
                      <Image src={declined} ml="16px" boxSize="27px" />
                    </Td>
                  </Tr>
                ))}
                {acceptedApplications.map((application) => (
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
                        to={"/projects/$projectId"}
                        params={{ projectId: application.project.id }}
                      >
                        {application.project.name}
                      </Link>
                    </Td>
                    <Td py="2" pl="2" fontSize="15px">
                      {application.role.name}
                    </Td>
                    <Td border={border} py="2" pl="6">
                      <Image src={correct} ml="19px" boxSize="22px" />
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
