import { useState, useEffect } from "react"
import {
  Box,
  Text,
  Flex,
  Heading,
  Link,
  Button,
  useToast,
} from "@chakra-ui/react"
import { useRouter } from "@tanstack/react-router"
import { ForgotPassImg } from "../login/components/forgot-pass-img"
import { FormContent } from "./components/form-content"
import { CompetenceTrack, StudyTrack, RegisterUser } from "../../types/register"
import { createUser } from "../../services/API/user.ts"
import { competenceTrackServices } from "../../services/API/competence-track.ts"
import { studyTrackServices } from "../../services/API/study-track.ts"

export const Register = () => {
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [competenceTrackId, setCompetenceTrackId] = useState("")
  const [studyTrackId, setStudyTrackId] = useState("")
  const [enrollmentYear, setEnrollmentYear] = useState(0)
  const [studyTracks, setStudyTracks] = useState<StudyTrack[]>([])
  const [competenceTracks, setCompetenceTracks] = useState<CompetenceTrack[]>(
    []
  )
  const toast = useToast()
  const router = useRouter()

  useEffect(() => {
    try {
      const fetchCompetenceTracksData = async () => {
        const data = await competenceTrackServices.getCompetenceTrack()
        setCompetenceTracks(data)
      }

      const fetchStudyTracksData = async () => {
        const data = await studyTrackServices.getStudyTracks()
        setStudyTracks(data)
      }

      fetchCompetenceTracksData()
      fetchStudyTracksData()
    } catch (error) {
      console.log(error)
    }
  }, [])

  const handleRegister = async () => {
    if (password !== confirmPassword) {
      toast({
        title: "Error",
        description: "Passwords do not match",
        status: "error",
        duration: 9000,
        isClosable: true,
      })
      return
    }
    try {
      const userData: RegisterUser = {
        firstName,
        lastName,
        email,
        password,
        studyTrackId,
        competenceTrackId,
        enrollmentYear,
      }
      const response = await createUser(userData)

      if (response.status === 201) {
        toast({
          title: "Success",
          description: "Successfully registered",
          status: "success",
          duration: 9000,
          isClosable: true,
        })
        router.navigate({ to: "/login" })
      }
    } catch (error: any) {
      if (error?.status === 409) {
        toast({
          title: "Error",
          description: "Email is already in use",
          status: "error",
          duration: 9000,
          isClosable: true,
        })
      } else if (error?.status === 400) {
        toast({
          title: "Error",
          description:
            "Please make sure that all fields are filled correctly and try again.",
          status: "error",
          duration: 9000,
          isClosable: true,
        })
      } else {
        toast({
          title: "Error",
          description: "Something went wrong, please try again later",
          status: "error",
          duration: 9000,
          isClosable: true,
        })
      }
    }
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

          <FormContent
            firstName={firstName}
            lastName={lastName}
            email={email}
            password={password}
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
          />

          <Button
            width="100%"
            mt="10"
            p="6"
            h="56px"
            fontWeight="600"
            onClick={handleRegister}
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
