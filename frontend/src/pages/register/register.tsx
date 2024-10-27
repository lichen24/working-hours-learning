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

export const Register = () => {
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
            />
            <InputField
              label="Last Name"
              placeholder="Last Name"
              type="text"
              icon={NameIcon}
            />
          </Flex>

          <InputField
            label="E-mail"
            placeholder="Enter your School e-mail"
            type="email"
            icon={EmailIcon}
          />
          <InputField
            label="Password"
            placeholder="Enter your password"
            type="password"
            icon={LockIcon}
          />
          <InputField
            label="Re-Password"
            placeholder="Enter your password again"
            type="password"
            icon={LockIcon}
          />

          <DropdownList
            icon={BookIcon}
            heading="Competence Track"
            dropDownOptions={competenceTracks}
          />
          <DropdownList
            icon={UserTagIcon}
            heading={"Class Code"}
            dropDownOptions={studyTracks}
          />
          <DropdownList
            icon={CalendarIcon}
            heading={"Year of Starting Studies"}
            dropDownOptions={[]}
          />

          <Button width="100%" mt="10" p="6" h="56px" fontWeight="600">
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
