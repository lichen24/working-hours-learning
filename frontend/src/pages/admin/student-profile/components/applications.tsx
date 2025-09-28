import CheckedIcon from "@/assets/admin-checked-icon.png"
import InspectIcon from "@/assets/admin-inspect-icon.png"
import { Route } from "@/routes/admin/students/$studentId"
import { Application } from "@/types/application/response"
import { CloseIcon } from "@chakra-ui/icons"
import {
  Divider,
  Flex,
  Image,
  Img,
  Table,
  TableContainer,
  Tbody,
  Td,
  Text,
  Thead,
  Tr,
} from "@chakra-ui/react"
import { Link } from "@tanstack/react-router"
import { useState } from "react"
import declined from "../../../../assets/iconizer-close-circle.svg"
import correct from "../../../../assets/iconizer-correct.svg"
import { AcceptApplicationModal } from "./modals/accept-application"
import { ApplicationDetailsModal } from "./modals/application-details"
import { DeclineApplicationModal } from "./modals/decline-application"

// import { DeleteConfirmationModal } from "./delete-confirmation-modal"
// import { EditApplicationModal } from "./edit-application"

export const Applications = () => {
  const { applications } = Route.useLoaderData()

  const [applicationData, setApplicationData] = useState<Application>()
  const [applicationId, setApplicationId] = useState("")
  const [openDetailsModal, setOpenDetailsModal] = useState(false)
  const [openAcceptModal, setOpenAcceptModal] = useState(false)
  const [openDeclineModal, setOpenDeclineModal] = useState(false)

  const rejectedApplications = applications.filter(
    (application) => application.status === "REJECTED"
  )

  const openApplications = applications.filter(
    (application) => application.status === "OPEN"
  )

  const acceptedApplications = applications.filter(
    (application) => application.status === "ACCEPTED"
  )

  // const usedPriorities = openApplications.map((app) => app.priority)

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
                        to={"/admin/projects/$projectId"}
                        params={{ projectId: application.project.id }}
                      >
                        {application.project.name}
                      </Link>
                    </Td>
                    <Td py="2" pl="2" fontSize="15px">
                      {application.role.name}
                    </Td>
                    <Td border={border} py="2" pl="2">
                      <Flex h="1rem" gap="8%" alignItems="center">
                        <Img
                          src={InspectIcon}
                          alt="Inspect application icon"
                          h="20px"
                          cursor="pointer"
                          onClick={() => {
                            setOpenDetailsModal(true)
                            setApplicationData(application)
                          }}
                        />
                        <Divider orientation="vertical" />
                        <Img
                          src={CheckedIcon}
                          alt="Accept application icon"
                          h="20px"
                          cursor="pointer"
                          onClick={() => {
                            setOpenAcceptModal(true)
                            setApplicationId(application.id)
                          }}
                        />

                        <Divider orientation="vertical" />
                        <CloseIcon
                          aria-label="Decline application icon"
                          color="firma.red"
                          h="16px"
                          cursor="pointer"
                          onClick={() => {
                            setOpenDeclineModal(true)
                            setApplicationId(application.id)
                          }}
                        />
                      </Flex>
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
      {openDetailsModal && (
        <ApplicationDetailsModal
          onClose={() => setOpenDetailsModal(false)}
          application={applicationData!}
        />
      )}
      {openAcceptModal && (
        <AcceptApplicationModal
          closeModal={() => setOpenAcceptModal(false)}
          applicationId={applicationId!}
        />
      )}
      {openDeclineModal && (
        <DeclineApplicationModal
          closeModal={() => setOpenDeclineModal(false)}
          applicationId={applicationId!}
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
                        to={"/admin/projects/$projectId"}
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
                        to={"/admin/projects/$projectId"}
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
