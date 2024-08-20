import {
  Button,
  Flex,
  FormControl,
  FormLabel,
  Heading,
  Input,
  InputGroup,
  InputLeftElement,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  Switch,
  Text,
  Textarea,
} from "@chakra-ui/react"
import { useState } from "react"
import {
  BsBackpack,
  BsBook,
  BsCalendar,
  BsChevronDown,
  BsEnvelope,
  BsPerson,
} from "react-icons/bs"
import { IconBox } from "../../../components/icon-box"
import { roles, technologies } from "../../../config/constants"
import { Profile } from "../../../types/profile"
import { MenuElement } from "./drop-down-menu-element"

interface InputElementProps {
  text: string
  value: string
  type?: string
  icon: React.ReactNode
}

const InputElement = ({ text, value, type, icon }: InputElementProps) => {
  return (
    <Flex direction={"column"} mt={"10px"} mr={"15px"}>
      <Text fontSize={"15px"}>{text}</Text>

      <InputGroup>
        <InputLeftElement pointerEvents="none" h={"50px"} pl={"15px"}>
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

interface MenuWithIconProps {
  icon: React.ReactNode
  title: string
}

const MenuWithIcon = ({ icon, title }: MenuWithIconProps) => {
  return (
    <Flex mt={"22.5px"} mr={"15px"}>
      <Menu>
        <IconBox icon={icon} size={"50px"} />

        <MenuButton
          as={Button}
          rightIcon={<BsChevronDown />}
          variant={"white"}
          bg={"transparent"}
          border={"none"}
          color={"firma.text"}
          w={"260px"}
          h={"50px"}
          textAlign={"left"}
          _hover={{ boxShadow: "none" }}
        >
          <Text
            color={"firma.shade"}
            fontSize={"15px"}
            position={"relative"}
            top={"-5px"}
          >
            {title}
          </Text>
          get values from backend
        </MenuButton>

        <MenuList>
          <MenuItem>Track 1</MenuItem>
          <MenuItem>Track 2</MenuItem>
          <MenuItem>Track 3</MenuItem>
        </MenuList>
      </Menu>
    </Flex>
  )
}

interface Props {
  profile: Profile
}

export const Information = ({ profile }: Props) => {
  const [selectedRoles, setSelectedRoles] = useState<string[]>([])
  const [selectedNotInterestedRoles, setSelectedNotInterestedRoles] = useState<
    string[]
  >([])
  const [selectedSkills, setSelectedSkills] = useState<string[]>([])
  const [skillsToLearn, setSkillsToLearn] = useState<string[]>([])

  return (
    <Flex
      direction={"column"}
      position={"relative"}
      top={"-30px"}
      gap={"20px"}
      px={"30px"}
    >
      <Flex alignItems="center" gap={2} justifyContent="center">
        <Text>Available for a new project:</Text>

        <Switch size="md" value={profile.isAvailable.toString()} />
      </Flex>

      <Heading size={"md"}>Information</Heading>

      {/* Text Inputs */}
      <Flex wrap={"wrap"} align={"center"}>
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

        <MenuWithIcon icon={<BsBackpack />} title={"Competence Track"} />

        <MenuWithIcon icon={<BsBook />} title={"Study Track"} />

        <MenuWithIcon
          icon={<BsCalendar />}
          title={"Year of Starting Studies"}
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
              values={technologies}
              selectedItems={selectedSkills}
              setSelectedItems={setSelectedSkills}
            />
          </FormControl>
        </Flex>

        <Flex direction={"column"} mt={"20px"} flex={1}>
          <FormControl>
            <FormLabel fontSize={"15px"} mt={"20px"}>
              Skills I Would Like To Learn
            </FormLabel>

            <MenuElement
              values={technologies}
              selectedItems={skillsToLearn}
              setSelectedItems={setSkillsToLearn}
            />
          </FormControl>
        </Flex>
      </Flex>
    </Flex>
  )
}
