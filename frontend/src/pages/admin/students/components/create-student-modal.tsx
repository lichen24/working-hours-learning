import { ErrorMessage } from "@/components/error-message"
import { toastBaseConfig } from "@/config/toast"
import { competenceTrackAPI } from "@/services/API/competence-track"
import { courseAPI } from "@/services/API/course"
import { studyTrackAPI } from "@/services/API/study-track"
import { userAPI } from "@/services/API/user"
import type { CompetenceTrack } from "@/types/competence-track/response"
import type { Course } from "@/types/course/response"
import type { StudyTrack } from "@/types/study-track/response"
import type { UserAdminCreatePayload } from "@/types/user/request"
import {
  Button,
  Divider,
  Flex,
  Heading,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  useToast,
} from "@chakra-ui/react"
import { HttpStatusCode, isAxiosError } from "axios"
import { useEffect, useState } from "react"
import type { ZodIssue } from "zod"
import { FormContent } from "../../../register/components/form-content"

interface Props {
  closeModal: (value: boolean) => void
}

export const CreateStudentModal = ({ closeModal }: Props) => {
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [studentId, setStudentId] = useState("")
  const [competenceTrackId, setCompetenceTrackId] = useState("")
  const [studyTrackId, setStudyTrackId] = useState("")
  const [enrollmentYear, setEnrollmentYear] = useState(0)
  const [studyTracks, setStudyTracks] = useState<StudyTrack[]>([])
  const [competenceTracks, setCompetenceTracks] = useState<CompetenceTrack[]>(
    []
  )
  const [courseId, setCourseId] = useState("")
  const [courses, setCourses] = useState<Course[]>([])
  const [errorMessage, setErrorMessage] = useState("")
  const [errorTitle, setErrorTitle] = useState("")
  const [openErrorModal, setOpenErrorModal] = useState(false)
  const toast = useToast()

  useEffect(() => {
    try {
      const fetchCompetenceTracksData = async () => {
        const competenceTracks = await competenceTrackAPI.getAll()
        setCompetenceTracks(competenceTracks)
      }

      const fetchStudyTracksData = async () => {
        const studyTracks = await studyTrackAPI.getAll()
        setStudyTracks(studyTracks)
      }

      const fetchCoursesData = async () => {
        const courses = await courseAPI.getAll()
        const activeCourses = courses.data.filter(
          (course) => course.isActive === true
        )
        setCourses(activeCourses)
      }
      fetchCoursesData()
      fetchCompetenceTracksData()
      fetchStudyTracksData()
    } catch (error) {
      console.log(error)
    }
  }, [])

  const isFormFilled =
    firstName &&
    lastName &&
    email &&
    password &&
    confirmPassword &&
    studyTrackId &&
    competenceTrackId &&
    enrollmentYear &&
    studentId

  const CreateStudent = async () => {
    if (password !== confirmPassword) {
      setErrorTitle("Password Error")
      setErrorMessage("Passwords do not match.")
      setOpenErrorModal(true)
      return
    }

    const userData: UserAdminCreatePayload = {
      firstName,
      lastName,
      email,
      password,
      studyTrackId,
      competenceTrackId,
      enrollmentYear,
      studentId,
      courseId,
    }

    try {
      await userAPI.createAsAdmin(userData)
      toast({
        ...toastBaseConfig.success,
        title: "Account created",
        description:
          "Please ask student to check their email to confirm their account before logging in",
      })

      closeModal(false)
    } catch (error) {
      if (isAxiosError(error)) {
        const { response } = error

        if (response) {
          const {
            data: { error },
          } = response

          if (error?.name === "ZodError") {
            const { issues }: { issues: ZodIssue[] } = error
            const errorTypes = issues.map((issue) => issue.path[1])
            const isEmailError = errorTypes.includes("email")
            const isPasswordError = errorTypes.includes("password")

            if (isEmailError && isPasswordError) {
              setErrorTitle("E-mail and Password Error")
              setErrorMessage(
                "Please ensure the e-mail address is valid. Please ensure the password is at least 8 characters long and includes a mix of letters, numbers, and special characters."
              )
            } else if (isEmailError) {
              setErrorTitle("E-mail Error")
              setErrorMessage("Please ensure the e-mail address is valid.")
            } else if (isPasswordError) {
              setErrorTitle("Password Error")
              setErrorMessage(
                "The password does not meet security requirements. Please ensure it is at least 8 characters long and includes a mix of letters, numbers, and special characters."
              )
            }

            setOpenErrorModal(true)
          }
        }

        if (error.status === HttpStatusCode.Conflict) {
          setErrorTitle("E-mail Error")
          setErrorMessage("This e-mail is already in use")
          setOpenErrorModal(true)
        }
      }
    }
  }

  return (
    <Modal isOpen={true} onClose={() => closeModal(false)} size="xl">
      <ModalOverlay bg="blackAlpha.600" />
      <ModalContent borderRadius="none" maxW="700px" minH="1085px" p="1%">
        <ModalHeader mt="4%">
          <ModalCloseButton
            mr="2%"
            mt="2%"
            bg="firma.red"
            border="0"
            color="white"
            _hover={{ boxShadow: "0 1px 5px #EA3C3C" }}
            _focus={{ bg: "firma.red" }}
          />
          <Heading fontSize="3xl">Create Student</Heading>
          <Divider mt="3%" />
        </ModalHeader>

        <ModalBody>
          <FormContent
            studentPage
            firstName={firstName}
            lastName={lastName}
            email={email}
            password={password}
            studentId={studentId}
            setStudentId={setStudentId}
            confirmPassword={confirmPassword}
            studyTracks={studyTracks}
            competenceTracks={competenceTracks}
            enrollmentYear={enrollmentYear}
            setCompetenceTrackId={setCompetenceTrackId}
            setStudyTrackId={setStudyTrackId}
            setEnrollmentYear={setEnrollmentYear}
            setFirstName={setFirstName}
            setLastName={setLastName}
            setEmail={setEmail}
            setPassword={setPassword}
            setConfirmPassword={setConfirmPassword}
            courses={courses}
            setCourseId={setCourseId}
          />
        </ModalBody>

        <ModalFooter justifyContent="center" flexDirection="column">
          <Divider />
          <Flex mt="5%">
            <Button
              maxW="120px"
              w="100%"
              p="1.4rem"
              type="submit"
              onClick={CreateStudent}
              disabled={!isFormFilled}
            >
              Save
            </Button>
            <Button
              maxW="120px"
              w="100%"
              p="1.4rem"
              variant="white"
              onClick={() => closeModal(false)}
            >
              Cancel
            </Button>
          </Flex>
        </ModalFooter>
      </ModalContent>
      {openErrorModal && (
        <ErrorMessage
          title={errorTitle}
          description={errorMessage}
          closeModal={() => {
            setOpenErrorModal(false)
          }}
        />
      )}
    </Modal>
  )
}
