import CheckedIcon from "@/assets/admin-checked-icon.png"
import InspectIcon from "@/assets/admin-inspect-icon.png"
import { ApplicationStatus } from "@/types/application/enums"
import { Application } from "@/types/application/response"
import { PaginationFilter } from "@/types/pagination/response"
import { CloseIcon } from "@chakra-ui/icons"
import { Divider, Flex, Img, Td, Tr } from "@chakra-ui/react"
import { Link } from "@tanstack/react-router"
import { useState } from "react"
import { ApplicationPriorityConfig } from "./application-priority-dropdown"
import { AcceptApplicationModal } from "./modals/accept-application-modal"
import { ApplicationDetailsModal } from "./modals/application-details-modal"
import { DeclineApplicationModal } from "./modals/decline-application-modal"

interface Props {
  applications: Application[]
  filter: PaginationFilter
}

export const ProjectApplicationContents = ({ applications, filter }: Props) => {
  const declined = filter.status === ApplicationStatus.REJECTED
  const accepted = filter.status === ApplicationStatus.ACCEPTED
  const [applicationData, setApplicationData] = useState<Application>()
  const [applicationId, setApplicationId] = useState("")
  const [openDetailsModal, setOpenDetailsModal] = useState(false)
  const [openAcceptModal, setOpenAcceptModal] = useState(false)
  const [openDeclineModal, setOpenDeclineModal] = useState(false)
  return (
    <>
      {applications.map((app, index) => (
        <Tr key={app.id}>
          <Td>{index + 1}</Td>
          <Td>
            <Link
              to={"/admin/students/$studentId"}
              params={{
                studentId: app.applicant.id,
              }}
            >
              {app.applicant.firstName} {app.applicant.lastName}
            </Link>
          </Td>
          <Td>{app.applicant.studentProfile.studyTrack.shortName}</Td>
          <Td>{app.applicant.studentProfile.competenceTrack.fullName}</Td>
          <Td>{new Date(app.appliedAt).toLocaleDateString()}</Td>
          <Td>{app.role?.name}</Td>
          <Td>
            {app.applicant.skills.map((skill) => skill.skill.name).join(", ")}
          </Td>
          <Td>{app.body}</Td>
          <Td>{ApplicationPriorityConfig[app.priority].text}</Td>
          <Td>
            <Flex h="1rem" gap="8%" alignItems="center">
              <Img
                src={InspectIcon}
                alt="Inspect application icon"
                h="20px"
                cursor="pointer"
                onClick={() => {
                  setOpenDetailsModal(true)
                  setApplicationData(app)
                }}
              />
              {!accepted && (
                <>
                  <Divider orientation="vertical" />
                  <Img
                    src={CheckedIcon}
                    alt="Accept application icon"
                    h="20px"
                    cursor="pointer"
                    onClick={() => {
                      setOpenAcceptModal(true)
                      setApplicationId(app.id)
                    }}
                  />
                </>
              )}
              {!declined && (
                <>
                  <Divider orientation="vertical" />
                  <CloseIcon
                    aria-label="Decline application icon"
                    color="firma.red"
                    h="16px"
                    cursor="pointer"
                    onClick={() => {
                      setOpenDeclineModal(true)
                      setApplicationId(app.id)
                    }}
                  />
                </>
              )}
            </Flex>
          </Td>
        </Tr>
      ))}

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
    </>
  )
}
