import {
  Flex,
  FormControl,
  FormLabel,
  Heading,
  Input,
  InputGroup,
  InputLeftElement,
  Text,
  Textarea,
} from "@chakra-ui/react"
import { Dispatch, SetStateAction, useEffect, useState } from "react"
import {
  BsBackpack,
  BsBook,
  BsCalendar,
  BsEnvelope,
  BsPerson,
} from "react-icons/bs"
import { roles } from "../../../config/constants"
import {
  fetchCompetenceTracks,
  fetchSkills,
  fetchStudyTracks,
} from "../../../services/api-services"
import {
  CompetenceTrack,
  Profile,
  SkillOnUser,
  StudyTrack,
} from "../../../types/profile"
import { MenuElement, MenuWithIcon } from "./drop-down-menu-element"

interface InputElementProps {
  text: string
  value: string
  type?: string
  icon: React.ReactNode
}

const InputElement = ({ text, value, type, icon }: InputElementProps) => {
  return (
    <Flex direction={"column"} mt={"10px"} gap={2}>
      <Text fontSize={"15px"}>{text}</Text>

      <InputGroup>
        <InputLeftElement pointerEvents="none" h={"50px"}>
          {icon}
        </InputLeftElement>

        <Input
          id={text}
          type={type ?? "text"}
          placeholder={`Enter ${text}`}
          bg={"#F8F9FA"}
          border={"1px solid #E9ECEF"}
          borderRadius={"full"}
          defaultValue={value}
          pl={"45px"}
          w={"326px"}
          h={"50px"}
          required
        />
      </InputGroup>
    </Flex>
  )
}

interface Props {
  profile: Profile
  setProfile: Dispatch<SetStateAction<Profile>>
}

export const Information = ({ profile, setProfile }: Props) => {
  const [competenceTracks, setCompetenceTracks] = useState<CompetenceTrack[]>(
    []
  ) // competence tracks from backend
  const [studyTracks, setStudyTracks] = useState<StudyTrack[]>([]) // study tracks from backend
  const [skillList, setSkillList] = useState<SkillOnUser[]>([]) // contains skills from backend
  const skillsAsString = skillList.map((s) => s.name)
  const [selectedRoles, setSelectedRoles] = useState<string[]>(
    profile.roles
      .filter((r) => r.isInterested === true)
      .map((role) => role.name)
  ) // roles that the user has set as interesting
  const [selectedNotInterestedRoles, setSelectedNotInterestedRoles] = useState<
    string[]
  >(
    profile.roles
      .filter((r) => r.isInterested === false)
      .map((role) => role.name)
  ) // roles the user has selected as not interesting
  const [selectedSkills, setSelectedSkills] = useState<string[]>(
    profile.skills
      .filter((s) => s.wantToLearn === false)
      .map((skill) => skill.name)
  ) // skills the user has
  const [skillsToLearn, setSkillsToLearn] = useState<string[]>(
    profile.skills
      .filter((s) => s.wantToLearn === true)
      .map((skill) => skill.name)
  ) // skills user has selected as would like to learn

  const years: string[] = Array.from(
    { length: 6 },
    (_, i) => (new Date().getFullYear() - i) as unknown as string
  )

  useEffect(() => {
    const fetchCompetenceTracksData = async () => {
      const data = await fetchCompetenceTracks()
      setCompetenceTracks(data)
    }
    const fetchStudyTracksData = async () => {
      const data = await fetchStudyTracks()
      setStudyTracks(data)
    }

    const fetchSkillList = async () => {
      const data = await fetchSkills()
      setSkillList(data)
    }
    fetchCompetenceTracksData()
    fetchStudyTracksData()
    fetchSkillList()
  }, [])

  useEffect(() => {
    /* const updatedRoles: RoleOnUser[] = [
      ...selectedRoles.map((name) => ({ id: name.toLowerCase, name: name, isInterested: true })),
      ...selectedNotInterestedRoles.map((name) => ({
        name,
        isInterested: false,
      })),
    ] */
    try {
      const updatedSkills: SkillOnUser[] = [
        ...selectedSkills.map((name) => {
          const skill: SkillOnUser = skillList.filter(
            (skillItem) => skillItem.name === name
          )[0]
          const result: SkillOnUser = {
            id: skill.id,
            name: skill.name,
            wantToLearn: false,
          }
          return result
        }),
        ...skillsToLearn.map((name) => {
          const skill: SkillOnUser = skillList.filter(
            (skillItem) => skillItem.name === name
          )[0]
          const result: SkillOnUser = {
            id: skill.id,
            name: skill.name,
            wantToLearn: false,
          }
          return result
        }),
      ]
      profile.skills = updatedSkills
      setProfile(profile)
    } catch (error) {
      console.log(error)
    }

    //profile.roles = updatedRoles
  }, [selectedRoles, selectedNotInterestedRoles, selectedSkills, skillsToLearn])

  return (
    <Flex
      direction={"column"}
      position={"relative"}
      top={"-30px"}
      gap={"20px"}
      px={"30px"}
    >
      <Heading size={"md"}>Information</Heading>

      {/* Text Inputs */}
      <Flex wrap={"wrap"} align={"center"} gap={2}>
        <InputElement
          text={"First Name"}
          value={profile.firstName}
          icon={<BsPerson />}
        />
        <InputElement
          text={"Last Name"}
          value={profile.lastName}
          icon={<BsPerson />}
        />
        <InputElement
          text={"Email"}
          value={profile.email}
          type={"email"}
          icon={<BsEnvelope />}
        />

        <MenuWithIcon
          icon={<BsBackpack />}
          title={"Competence Track"}
          defaultValue={profile.studentProfile?.competenceTrack}
          menuOptions={competenceTracks}
        />

        <MenuWithIcon
          icon={<BsBook />}
          title={"Study Track"}
          defaultValue={profile.studentProfile?.studyTrack}
          menuOptions={studyTracks}
        />

        <MenuWithIcon
          icon={<BsCalendar />}
          title={"Year of Starting Studies"}
          defaultValue={
            profile.studentProfile?.enrollmentYear as unknown as string
          }
          menuOptions={years}
        />
      </Flex>

      <Heading size={"md"} mt={"20px"}>
        Biography
      </Heading>

      {/* About Me */}
      <Flex wrap={"wrap"}>
        <Flex direction={"column"} w={"full"}>
          <Text>About Me</Text>

          <Textarea
            id={"About Me"}
            placeholder={"Tell Us About Yourself"}
            bg={"#F8F9FA"}
            border={"1px solid #E9ECEF"}
            borderRadius={"20px"}
            defaultValue={profile.bio ?? ""}
            maxH={"200px"}
            minLength={50}
            maxLength={500}
            required
          />
        </Flex>
      </Flex>

      {/* Select Roles Section */}
      <Flex direction={"row"}>
        <Flex direction={"column"} mt={"20px"} flex={1}>
          <FormControl>
            <FormLabel fontSize={"15px"} mt={"20px"}>
              Interested In Roles
            </FormLabel>

            <MenuElement
              values={roles}
              selectedItems={selectedRoles}
              setSelectedItems={setSelectedRoles}
              profileData={profile}
            />
          </FormControl>
        </Flex>

        <Flex direction={"column"} mt={"20px"} flex={1}>
          <FormControl>
            <FormLabel fontSize={"15px"} mt={"20px"}>
              Not Interested In Roles
            </FormLabel>

            <MenuElement
              values={roles}
              selectedItems={selectedNotInterestedRoles}
              setSelectedItems={setSelectedNotInterestedRoles}
              profileData={profile}
            />
          </FormControl>
        </Flex>
      </Flex>

      {/* Select Skills Section */}
      <Flex direction={"row"}>
        <Flex direction={"column"} mt={"20px"} flex={1}>
          <FormControl>
            <FormLabel fontSize={"15px"} mt={"20px"}>
              My Skills
            </FormLabel>

            <MenuElement
              values={skillsAsString}
              selectedItems={selectedSkills}
              setSelectedItems={setSelectedSkills}
              profileData={profile}
            />
          </FormControl>
        </Flex>

        <Flex direction={"column"} mt={"20px"} flex={1}>
          <FormControl>
            <FormLabel fontSize={"15px"} mt={"20px"}>
              Skills I Would Like To Learn
            </FormLabel>

            <MenuElement
              values={skillsAsString}
              selectedItems={skillsToLearn}
              setSelectedItems={setSkillsToLearn}
              profileData={profile}
            />
          </FormControl>
        </Flex>
      </Flex>
    </Flex>
  )
}
