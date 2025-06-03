import { competenceTrackAPI } from "@/services/API/competence-track.ts"
import { studyTrackAPI } from "@/services/API/study-track"
import { userAPI } from "@/services/API/user.ts"
import { CompetenceTrack } from "@/types/competence-track/response"
import { StudyTrack } from "@/types/study-track/response"
import { UserCreatePayload } from "@/types/user/request"
import {
  Box,
  Button,
  Flex,
  Heading,
  Link,
  List,
  ListItem,
  Text,
  useToast,
} from "@chakra-ui/react"
import { useRouter } from "@tanstack/react-router"
import { useEffect, useState } from "react"
import { ForgotPassImg } from "../login/components/forgot-pass-img"
import { FormContent } from "./components/form-content"

export const Register = () => {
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
  const [errorMessages, setErrorMessages] = useState([])
  const toast = useToast()
  const router = useRouter()

  useEffect(() => {
    try {
      const fetchCompetenceTracksData = async () => {
        const data = await competenceTrackAPI.getAll()
        setCompetenceTracks(data)
      }

      const fetchStudyTracksData = async () => {
        const data = await studyTrackAPI.getAll()
        setStudyTracks(data)
      }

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
    enrollmentYear

  const handleRegister = async () => {
    if (password !== confirmPassword) {
      toast({
        title: "Error",
        description: "Passwords don't match.",
        status: "error",
        duration: 9000,
        isClosable: true,
      })
      return
    }

    // FIXME: Matteus - I will refactor this in @feat/graceful-errors
    const userData: UserCreatePayload = {
      firstName,
      lastName,
      email,
      password,
      studentId,
      studyTrackId,
      competenceTrackId,
      enrollmentYear,
    }

    await userAPI
      .create(userData)
      .then(() => {
        toast({
          title: "Success",
          description:
            "Registeration was succesfull. Please confirm your email before logging in.",
          status: "success",
          duration: 9000,
          isClosable: true,
        })
        router.navigate({ to: "/login" })
      })
      .catch(() => {
        toast({
          title: "Error",
          description: "Something went wrong, please try again later.",
          status: "error",
          duration: 9000,
          isClosable: true,
        })
      })

    //   // When the error status is 400,
    //   // map the specific issues to display more user friendly error messages
    //   if (error?.status === 400) {
    //     const errorMessages = issues.map((issue: any) => issue.message)
    //     setErrorMessages(errorMessages)
    //     window.scrollTo({ top: 0 })
    //   } else {
    //     toast({
    //       title: "Error",
    //       description: "Something went wrong, please try again later.",
    //       status: "error",
    //       duration: 9000,
    //       isClosable: true,
    //     })
    //     setErrorMessages([])
    //   }
    // }
  }

  return (
    <Box bg="white">
      <Flex justifyContent="space-between">
        <ForgotPassImg />
        <Flex
          border="#E9ECEF solid 1px"
          p="12"
          color="firma.shade"
          textAlign="center"
          flexDir="column"
          m="auto"
          fontWeight="500"
          gap="3"
          transform="scale(0.9)"
          zIndex="1"
          bg="white"
        >
          <Heading color="black">Welcome to Project Gate!</Heading>
          <Text mt="-2" mb="3">
            Enter your details to register and continue with us.
          </Text>

          {/* List error messages if there are any */}
          {errorMessages.length > 0 && (
            <Box bg="red.100" p="4" mb="4" color="red.500" textAlign="left">
              <Text fontWeight="bold">Error</Text>
              <List>
                {errorMessages.map((message, index) => (
                  <ListItem key={index}>{message}</ListItem>
                ))}
              </List>
            </Box>
          )}

          <FormContent
            firstName={firstName}
            lastName={lastName}
            email={email}
            password={password}
            confirmPassword={confirmPassword}
            studentId={studentId}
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
            setStudentId={setStudentId}
          />

          <Button
            width="100%"
            mt="10"
            p="6"
            h="56px"
            fontWeight="600"
            // If form is not fully filled, show an error message and disable the button
            onClick={
              isFormFilled
                ? handleRegister
                : () => {
                    setErrorMessages([])
                    toast({
                      title: "Error",
                      description: "Please fill in all fields and try again.",
                      status: "error",
                      duration: 9000,
                      isClosable: true,
                    })
                  }
            }
            disabled={!isFormFilled}
          >
            Register
          </Button>

          <Text mt="1">
            Already have an account?{" "}
            <Link href="/login" color="firma.main" textDecor="underline">
              Login
            </Link>
          </Text>
        </Flex>
      </Flex>
    </Box>
  )
}
