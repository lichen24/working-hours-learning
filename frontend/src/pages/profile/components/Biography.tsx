import { Flex, Text, Divider, Center, Button, Icon } from "@chakra-ui/react"
import { Tag } from "../../../components/Tag"
import { Link } from "@tanstack/react-router"
import { EditIcon } from "@chakra-ui/icons"

export interface BiographyProps {
  aboutMe?: string
  interestedRoles?: string[]
  notInterestedRoles?: string[]
  skills?: string[]
  skillsToLearn?: string[]
  profileId: string
}

export const Biography: React.FC<BiographyProps> = ({
  aboutMe,
  interestedRoles,
  notInterestedRoles,
  skills,
  skillsToLearn,
  profileId,
}) => {
  return (
    <Flex direction={"column"} pt={"20px"}>
      <Text color={"firma.shade"}>ABOUT ME</Text>
      <Text mt={"10px"}>{aboutMe}</Text>

      <Flex mt={"20px"}>
        <Flex direction={"column"}>
          <Text color={"firma.shade"}>INTERESTED IN ROLES</Text>
          <Flex
            direction={"column"}
            left={"-10px"}
            position={"relative"}
            mt={"10px"}
          >
            {interestedRoles?.map((role) => <Tag key={role} text={role} />)}
          </Flex>
        </Flex>

        <Center>
          <Divider orientation={"vertical"} mx={"20px"} color={"firma.shade"} />
        </Center>

        <Flex direction={"column"}>
          <Text color={"firma.shade"}>NOT INTERESTED IN ROLES</Text>
          <Flex wrap={"wrap"} left={"-10px"} position={"relative"} mt={"10px"}>
            {notInterestedRoles?.map((role) => <Tag key={role} text={role} />)}
          </Flex>
        </Flex>
      </Flex>

      <Text color={"firma.shade"} mt={"20px"}>
        MY SKILLS
      </Text>
      <Flex wrap={"wrap"} left={"-10px"} position={"relative"} mt={"10px"}>
        <Flex wrap={"wrap"}>
          {skills?.map((skill) => <Tag key={skill} text={skill} />)}
        </Flex>
      </Flex>

      <Text color={"firma.shade"} mt={"20px"}>
        SKILLS I WOULD LIKE TO LEARN
      </Text>
      <Flex justifyContent={"space-between"} mt={"10px"}>
        <Flex wrap={"wrap"} left={"-10px"} position={"relative"}>
          {skillsToLearn?.map((skill) => <Tag key={skill} text={skill} />)}
        </Flex>
        <Link
          to={"/profile/$profileId/edit"}
          params={{ profileId: String(profileId) }}
        >
          <Button rightIcon={<EditIcon />} mt={"auto"}>
            Edit Profile
          </Button>
        </Link>
      </Flex>
    </Flex>
  )
}
