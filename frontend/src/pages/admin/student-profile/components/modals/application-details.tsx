import { AdminModal } from "@/pages/admin/components/admin-modal"
import { Application } from "@/types/application/response"
import { Flex } from "@chakra-ui/react"
import { useState } from "react"
// import { ApplicationPriorityConfig } from "../application-priority-dropdown"
import { ApplicationPriority } from "@/types/application/enums"
import { AcceptApplicationModal } from "./accept-application"
import { DeclineApplicationModal } from "./decline-application"
import { DetailField } from "./detail-field"
// import { DetailField } from "./detail-field"

interface Props {
  application: Application
  onClose: () => void
}

const ApplicationPriorityConfig = {
  [ApplicationPriority.PRIMARY]: {
    text: "Primary",
  },
  [ApplicationPriority.SECONDARY]: {
    text: "Secondary",
  },
  [ApplicationPriority.TERTIARY]: {
    text: "Tertiary",
  },
}

export const ApplicationDetailsModal = ({ application, onClose }: Props) => {
  const priorityText = ApplicationPriorityConfig[application.priority].text
  const [openAcceptModal, setOpenAcceptModal] = useState(false)
  const [openDeclineModal, setOpenDeclineModal] = useState(false)

  if (openAcceptModal) {
    return (
      <AcceptApplicationModal
        closeModal={() => setOpenAcceptModal(false)}
        applicationId={application.id}
        setOpenDetailsModal={onClose}
      />
    )
  }

  if (openDeclineModal) {
    return (
      <DeclineApplicationModal
        closeModal={() => setOpenDeclineModal(false)}
        applicationId={application.id}
        setOpenDetailsModal={onClose}
      />
    )
  }

  return (
    <AdminModal
      heading={`${application.applicant.firstName} ${application.applicant.lastName}`}
      headingItem={
        <DetailField title="Priority:" value={priorityText} fontSize="md" />
      }
      closeModal={onClose}
      contentGap="0.6rem"
      mb="0"
      modalContent={
        <>
          <Flex w="70%" gap="0.5rem" flexDir="column">
            <DetailField
              title="Project Applied:"
              value={application.project.name}
            />
            <DetailField
              title="Group:"
              value={application.applicant.studentProfile.studyTrack.shortName}
            />
            <DetailField
              title="Track:"
              value={
                application.applicant.studentProfile.competenceTrack.fullName
              }
            />
            <DetailField title="Role Applied:" value={application.role.name} />
          </Flex>

          <DetailField
            titleOnTop="Application:"
            value={application.body}
            h="8rem"
            borderRadius="2xl"
            fontSize="sm"
            fontWeight="medium"
          />

          <Flex w="70%" gap="0.5rem" flexDir="column" mt="1%">
            <DetailField
              title="Skills:"
              value={application.applicant.skills
                .map((skill) => skill.skill.name)
                .join(", ")}
            />
            <DetailField
              title="Applied on:"
              value={new Date(application.appliedAt).toLocaleDateString()}
            />
          </Flex>
        </>
      }
      deleteButton
      deleteButtonText="Decline"
      saveButtonText="Accept"
      onSave={() => {
        setOpenAcceptModal(true)
      }}
      onDelete={() => {
        setOpenDeclineModal(true)
      }}
    />
  )
}
