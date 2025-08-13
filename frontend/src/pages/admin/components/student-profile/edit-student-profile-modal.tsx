import BookIcon from "@/assets/register-book.png"
import NameIcon from "@/assets/register-icon.png"
import UserIcon from "@/assets/register-user-tag.png"
import EmailIcon from "@/assets/sms.png"
import { IconInput } from "@/components/icon-input.tsx"
import { useAuth } from "@/hooks/use-auth.ts"
import { DropdownList } from "@/pages/register/components/drop-down-list.tsx"
import { noteAPI } from "@/services/API/note.ts"
import { studyTrackAPI } from "@/services/API/study-track.ts"
import { userAPI } from "@/services/API/user.ts"
import { StudyTrack } from "@/types/study-track/response.ts"
import { User } from "@/types/user/response.ts"
import { displayErrorToast } from "@/utils/toast-manager.ts"
import { Box, Flex, Text, Textarea } from "@chakra-ui/react"
import { useQueryClient } from "@tanstack/react-query"
import { isAxiosError } from "axios"
import { useEffect, useRef, useState } from "react"
import { AdminModal } from "../admin-modal.tsx"
import { ConfirmationModal } from "../confirmation-modal.tsx"

interface Props {
  closeModal: (value: boolean) => void
  studentData: User
  // setStudentId: (value: string) => void
}

export const EditStudentProfileModal = ({
  closeModal,
  studentData,
  // setStudentId,
}: Props) => {
  const { user } = useAuth()
  const [openConfirmationModal, setOpenConfirmationModal] = useState(false)
  const [firstName, setFirstName] = useState(studentData.firstName)
  const [lastName, setLastName] = useState(studentData.lastName)
  const [username, setUsername] = useState(studentData.username)
  // const [userId, setUserId] = useState(studentData.id) // is this needed ?
  const [studentId, setStudentId] = useState(
    studentData.studentProfile?.studentId ?? ""
  ) // student id number
  const [studyTracks, setStudyTracks] = useState<StudyTrack[]>([])
  const [studyTrack, setStudyTrack] = useState<string>()
  const [note, setNote] = useState("")
  const queryClient = useQueryClient()
  const initStudyTrack = useRef<string | undefined>(undefined)

  useEffect(() => {
    const fetchStudyTracks = async () => {
      try {
        const studyTracks = await studyTrackAPI.getAll()
        setStudyTracks(studyTracks)

        const currentStudyTrack = studyTracks.find(
          (track) => track.fullName === studentData.studentProfile?.studyTrack
        )?.id
        setStudyTrack(currentStudyTrack)

        if (initStudyTrack.current === undefined) {
          initStudyTrack.current = currentStudyTrack
        }
      } catch (error) {
        console.error("Failed to fetch study tracks:", error)
      }
    }

    fetchStudyTracks()
  }, [studentData?.studentProfile?.studyTrack])

  const checkStudentChanges = () => {
    return (
      firstName !== studentData.firstName ||
      lastName !== studentData.lastName ||
      username !== studentData.username ||
      studentId !== studentData.studentProfile?.studentId ||
      studyTrack !== initStudyTrack.current
    )
  }

  const updateStudentProfile = async () => {
    try {
      let refreshResourcePage = false
      if (checkStudentChanges()) {
        await userAPI.updateProfile(studentData.id, {
          firstName,
          lastName,
          email: username,
          studentId: studentId,
          studyTrack: studyTrack,
        })
        // setStudentId(userId) // change ?
        refreshResourcePage = true
        await queryClient.invalidateQueries({ queryKey: ["student"] })
      }

      if (note.trim() !== "" && user?.id) {
        await noteAPI.create({
          userTarget: studentData.id,
          userWriter: user.id,
          note,
        })
        refreshResourcePage = true
        await queryClient.invalidateQueries({
          queryKey: ["notes", studentData.id],
        })
      }

      if (refreshResourcePage) {
        await queryClient.invalidateQueries({ queryKey: ["resourcePage"] })
      }

      closeModal(false)
    } catch (error) {
      if (isAxiosError(error)) {
        let message =
          error.response?.data?.message || "Failed to update user information"

        if (message.includes("ID already in use")) {
          message = "This student ID is already in use."
        }

        displayErrorToast(error, null, {
          title: "Update Failed",
          description: message,
        })
      } else displayErrorToast(error, null)

      console.log(error)
    }
  }

  if (openConfirmationModal) {
    return (
      <ConfirmationModal
        closeModal={() => setOpenConfirmationModal(false)}
        title="Save Changes"
        action="save edits to this student profile"
        onSave={updateStudentProfile}
      />
    )
  }

  return (
    <AdminModal
      closeModal={() => closeModal(false)}
      heading="Edit student profile"
      mb="1%"
      contentGap="1.3rem"
      px="1%"
      modalContent={
        <>
          <Flex gap="4%">
            <IconInput
              label="First Name"
              placeholder="First Name"
              type="text"
              icon={NameIcon}
              value={firstName!}
              onChange={(e) => setFirstName(e.target.value)}
              w="1/2"
            />

            <IconInput
              label="Last Name"
              placeholder="Last Name"
              type="text"
              icon={NameIcon}
              value={lastName!}
              onChange={(e) => setLastName(e.target.value)}
              w="1/2"
            />
          </Flex>

          <IconInput
            label="E-mail"
            placeholder="Enter e-mail"
            type="email"
            icon={EmailIcon}
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <IconInput
            label="Student ID number"
            placeholder="Enter student ID number"
            type="text"
            icon={UserIcon}
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
          />

          <DropdownList
            icon={BookIcon}
            heading="Competence Track"
            dropDownOptions={studyTracks}
            onChange={(e) => setStudyTrack(e.toString())}
            studentTrackValue={
              studyTracks.find((track) => track.id === studyTrack)?.fullName
            }
            width="33rem"
          />

          <Box mt="2%">
            <Text textAlign="left" color="#2B2E48" fontSize="sm" mb="1%">
              Notes
            </Text>
            <Textarea
              placeholder="Write here..."
              value={note}
              minH="110px"
              bg="gray.50"
              border="1px solid #E9ECEF"
              borderRadius="1rem"
              onChange={(e) => setNote(e.target.value)}
              pl="5%"
              pt="3%"
            />
          </Box>
        </>
      }
      onSave={() => setOpenConfirmationModal(true)}
    />
  )
}
