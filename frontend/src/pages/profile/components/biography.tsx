import { Flex, Text, Divider, Center, Button } from "@chakra-ui/react"
import { Link } from "@tanstack/react-router"
import { EditIcon } from "@chakra-ui/icons"

import { Tag } from "../../../components/tag"
import { RoleOnUser } from "../../../types/profile"
import { SkillOnUser } from "../../../types/profile"

interface BiographyProps {
  profileId: string
  bio?: string
  roles: RoleOnUser[]
  skills: SkillOnUser[]
}

export const Biography = ({
  profileId,
  bio,
  roles,
  skills,
}: BiographyProps) => {
  return (
    <Flex direction={"column"} pt={"20px"}>
      <Text color={"firma.shade"}>ABOUT ME</Text>
      <Text mt={"10px"}>{bio}</Text>
      <Flex mt={"20px"}>
        <Flex direction={"column"}>
          <Text color={"firma.shade"}>INTERESTED IN ROLES</Text>
          <Flex
            direction={"column"}
            left={"-10px"}
            position={"relative"}
            mt={"10px"}
          >
            {roles.map(
              ({ name, isInterested }) =>
                isInterested && <Tag key={name} text={name} />
            )}
          </Flex>
        </Flex>
        <Center>
          <Divider orientation={"vertical"} mx={"20px"} color={"firma.shade"} />
        </Center>
        <Flex direction={"column"}>
          <Text color={"firma.shade"}>NOT INTERESTED IN ROLES</Text>
          <Flex wrap={"wrap"} left={"-10px"} position={"relative"} mt={"10px"}>
            {roles.map(
              ({ name, isInterested }) =>
                !isInterested && <Tag key={name} text={name} />
            )}
          </Flex>
        </Flex>
      </Flex>
      <Text color={"firma.shade"} mt={"20px"}>
        MY SKILLS
      </Text>
      <Flex wrap={"wrap"} left={"-10px"} position={"relative"} mt={"10px"}>
        <Flex wrap={"wrap"}>
          {skills.map(({ name, wantToLearn }) => {
            if (!wantToLearn) {
              return <Tag key={name} text={name} />
            }
          })}
        </Flex>
      </Flex>
      <Text color={"firma.shade"} mt={"20px"}>
        SKILLS I WOULD LIKE TO LEARN
      </Text>
      <Flex justifyContent={"space-between"} mt={"10px"}>
        <Flex wrap={"wrap"} left={"-10px"} position={"relative"}>
          {skills.map(
            ({ name, wantToLearn }) =>
              wantToLearn && <Tag key={name} text={name} />
          )}
        </Flex>
        <Link to={"/profile/$profileId/edit"} params={{ profileId }}>
          <Button rightIcon={<EditIcon />} mt={"auto"}>
            Edit Profile
          </Button>
        </Link>
      </Flex>
    </Flex>
  )
}
