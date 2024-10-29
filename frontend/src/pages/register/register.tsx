import { Box, Text, Flex, Heading, Link, Button } from "@chakra-ui/react"
import { ForgotPassImg } from "../login/components/forgot-pass-img"
import { InputField } from "./components/inputfield"
import { DropdownList } from "./components/dropdown-list"
import NameIcon from "../../assets/register-icon.png"
import LockIcon from "../../assets/lock.png"
import EmailIcon from "../../assets/sms.png"
import BookIcon from "../../assets/register-book.png"
import CalendarIcon from "../../assets/register-calendar.png"
import UserTagIcon from "../../assets/register-user-tag.png"
import { useEffect, useState } from "react"
import { CompetenceTrack, StudyTrack } from "../../types/register"
import {
  fetchCompetenceTracks,
  fetchStudyTracks,
} from "../../services/api-services"

// TODO: functionality :)
// TODO: strong password check, email check, matching password check, no empty fields, ...
// TODO: confirm email notification

export const Register = () => {
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")

  const [competenceTracks, setCompetenceTracks] = useState<CompetenceTrack[]>(
    []
  )
  const [studyTracks, setStudyTracks] = useState<StudyTrack[]>([])

  const [competenceTrack, setCompetenceTrack] = useState("")
  const [studyTrack, setStudyTrack] = useState("")
  const [startingYear, setStartingYear] = useState("")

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

  const handleFormSubmit = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()

    console.log("Form data", {
      firstName,
      lastName,
      email,
      password,
      confirmPassword,
      competenceTrack,
      studyTrack,
      startingYear,
    })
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
            onChange={(value) => setCompetenceTrack(value)}
          />
          <DropdownList
            icon={UserTagIcon}
            heading={"Class Code"}
            dropDownOptions={studyTracks}
            onChange={(value) => setStudyTrack(value)}
          />
          <DropdownList
            icon={CalendarIcon}
            heading={"Year of Starting Studies"}
            dropDownOptions={[]}
            onChange={(value) => setStartingYear(value)}
          />

          <Button
            width="100%"
            mt="10"
            p="6"
            h="56px"
            fontWeight="600"
            onClick={handleFormSubmit}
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
