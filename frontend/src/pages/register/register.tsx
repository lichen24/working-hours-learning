import { toastBaseConfig } from "@/config/toast"
import { Route } from "@/routes/register"
import { userAPI } from "@/services/API/user.ts"
import { UserCreatePayload } from "@/types/user/request"
import { displayErrorToast } from "@/utils/toast-manager"
import {
  Box,
  Button,
  Center,
  Flex,
  Heading,
  Image,
  Link,
  List,
  ListItem,
  Text,
  useMediaQuery,
  useToast,
} from "@chakra-ui/react"
import { useRouter } from "@tanstack/react-router"
import { HttpStatusCode, isAxiosError } from "axios"
import { useState } from "react"
import { ZodIssue } from "zod"
import PGlogo from "../../assets/project-gate-full-logo.svg"
import { ForgotPassImg } from "../login/components/forgot-pass-img"
import { FormContent } from "./components/form-content"

export const Register = () => {
  const { competenceTracks, studyTracks } = Route.useLoaderData()
  const toast = useToast()
  const router = useRouter()
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [studentId, setStudentId] = useState("")
  const [competenceTrackId, setCompetenceTrackId] = useState("")
  const [studyTrackId, setStudyTrackId] = useState("")
  const [enrollmentYear, setEnrollmentYear] = useState(0)
  const [errorMessages, setErrorMessages] = useState<string[]>([])
  const [isBigScreen] = useMediaQuery("(min-width: 1920px)")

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
        ...toastBaseConfig.error,
        title: "Password mismatch",
        description: "Passwords don't match, please try again",
      })
      return
    }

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

    try {
      await userAPI.create(userData)
      setErrorMessages([])

      toast({
        ...toastBaseConfig.success,
        title: "Account created",
        description:
          "Please check your email to confirm your account before logging in",
      })

      await router.navigate({ to: "/login" })
    } catch (error) {
      if (isAxiosError(error)) {
        const { response } = error

        if (response) {
          const {
            data: { error },
          } = response

          if (error.name === "ZodError") {
            const { issues }: { issues: ZodIssue[] } = error

            // Map the issues to display more user friendly error messages
            const errorMessages = issues.map((issue) => issue.message)
            setErrorMessages(errorMessages)
            window.scrollTo({ top: 0 })
          }
        }
      }

      displayErrorToast(error, {
        [HttpStatusCode.BadRequest]: {
          title: "Registration failed",
          description: "Please correct the invalid information and try again",
        },
        [HttpStatusCode.Conflict]: {
          title: "Username unavailable",
          description: "Please choose a different username",
        },
      })
    }
  }

  return (
    <Box bg="white" minH="100vh" position="relative">
      {!isBigScreen && (
        <Link href="/">
          <Box top="16px" left="16px" position="absolute" overflow="hidden">
            <Image src={PGlogo} alt="Project Gate Logo" w="100%" maxW="150px" />
          </Box>
        </Link>
      )}
      <Flex
        w="100%"
        maxW="1920px"
        h={isBigScreen ? "940px" : "auto"}
        minH={isBigScreen ? "auto" : "100vh"}
      >
        {isBigScreen && <ForgotPassImg />}
        <Center
          w={isBigScreen ? "calc(100% - 960px)" : "100%"}
          minH={isBigScreen ? "940px" : "100vh"}
          px={{ base: "16px", md: "32px" }}
          pt={isBigScreen ? "15px" : "80px"}
          py={isBigScreen ? "15px" : "80px"}
        >
          <Flex
            border="#E9ECEF solid 1px"
            p="8"
            color="firma.shade"
            textAlign="center"
            flexDir="column"
            m="auto"
            fontWeight="500"
            gap="1"
            bg="white"
            maxW="520px"
            w="100%"
            minHeight={isBigScreen ? "auto" : "643px"}
          >
            <Heading color="black" fontSize="3xl">
              Welcome to Project Gate!
            </Heading>
            <Text mt="-2" mb="1">
              Enter your details to register and continue with us.
            </Text>

            {/* List error messages if there are any */}
            {errorMessages.length > 0 && (
              <Box bg="red.100" p="4" mb="4" color="red.500" textAlign="left">
                <Text fontWeight="bold">Error</Text>
                <List
                  style={{ listStylePosition: "inside", listStyleType: "disc" }}
                >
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
                        ...toastBaseConfig.error,
                        title: "Incomplete form",
                        description:
                          "Please fill out all fields before submitting",
                      })
                    }
              }
              disabled={!isFormFilled}
            >
              Register
            </Button>

            <Text mt="0">
              Already have an account?{" "}
              <Link href="/login" color="firma.main" textDecor="underline">
                Login
              </Link>
            </Text>
          </Flex>
        </Center>
      </Flex>
    </Box>
  )
}
