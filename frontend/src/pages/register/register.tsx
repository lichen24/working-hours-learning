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
import { InputField } from "./components/input-field"
import { DropdownList } from "./components/drop-down-list"
import NameIcon from "../../assets/register-icon.png"
import LockIcon from "../../assets/lock.png"
import EmailIcon from "../../assets/sms.png"
import BookIcon from "../../assets/register-book.png"
import CalendarIcon from "../../assets/register-calendar.png"
import UserTagIcon from "../../assets/register-user-tag.png"
import { CompetenceTrack, StudyTrack, RegisterUser } from "../../types/register"
import {
  fetchCompetenceTracks,
  fetchStudyTracks,
  createUser,
} from "../../services/api-services"

export const Register = () => {
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [competenceTrackId, setCompetenceTrackId] = useState("")
  const [studyTrackId, setStudyTrackId] = useState("")
  const [enrollmentYear, setEnrollmentYear] = useState(0)
  const toast = useToast()
  const router = useRouter()

  const [competenceTracks, setCompetenceTracks] = useState<CompetenceTrack[]>(
    []
  )
  const [studyTracks, setStudyTracks] = useState<StudyTrack[]>([])

  useEffect(() => {
    try {
      const fetchCompetenceTracksData = async () => {
        const data = await fetchCompetenceTracks()
        setCompetenceTracks(data)
      }

      const fetchStudyTracksData = async () => {
        const data = await fetchStudyTracks()
        setStudyTracks(data)
      }

      fetchCompetenceTracksData()
      fetchStudyTracksData()
    } catch (error) {
      console.log(error)
    }
  }, [])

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

          <Flex justifyContent="space-between" width="100%" gap="5">
            <InputField
              label="First Name"
              placeholder="First Name"
              type="text"
              icon={NameIcon}
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />
            <InputField
              label="Last Name"
              placeholder="Last Name"
              type="text"
              icon={NameIcon}
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
          </Flex>

          <InputField
            label="E-mail"
            placeholder="Enter your School e-mail"
            type="email"
            icon={EmailIcon}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <InputField
            label="Password"
            placeholder="Enter your password"
            type="password"
            icon={LockIcon}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <InputField
            label="Re-Password"
            placeholder="Enter your password again"
            type="password"
            icon={LockIcon}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />

          <DropdownList
            icon={BookIcon}
            heading="Competence Track"
            dropDownOptions={competenceTracks}
            onChange={(e) => setCompetenceTrackId(e.toString())}
          />
          <DropdownList
            icon={UserTagIcon}
            heading={"Class Code"}
            dropDownOptions={studyTracks}
            onChange={(e) => setStudyTrackId(e.toString())}
          />
          <DropdownList
            icon={CalendarIcon}
            heading={"Year of Starting Studies"}
            dropDownOptions={[]}
            onChange={(e) => setEnrollmentYear(parseInt(e))}
          />

          <Button
            width="100%"
            mt="10"
            p="6"
            h="56px"
            fontWeight="600"
            onClick={async () => {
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
                const success = await createUser(userData)
                if (success) {
                  toast({
                    title: "Success",
                    description: "Successfully registered",
                    status: "success",
                    duration: 9000,
                    isClosable: true,
                  })
                  router.navigate({ to: "/login" })
                } else {
                  toast({
                    title: "Error",
                    description: "There was an error registering",
                    status: "error",
                    duration: 9000,
                    isClosable: true,
                  })
                }
              } catch (error) {
                toast({
                  title: "Unexpected error",
                  description: "Something went wrong, please try again later.",
                  status: "error",
                  duration: 9000,
                  isClosable: true,
                })
              }
            }}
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
