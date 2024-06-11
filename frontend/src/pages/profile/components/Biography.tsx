import { Flex, Text, Divider, Center, Button } from "@chakra-ui/react"
import { Link } from "@tanstack/react-router"
import { EditIcon } from "@chakra-ui/icons"

import { Tag } from "../../../components/Tag"
import { RolesOnUser } from "../../../types/ProfileProps"
import { SkillsOnUser } from "../../../types/ProfileProps"

interface BiographyProps {
  profileId: string
  bio: string | null
  roles: RolesOnUser[]
  skills: SkillsOnUser[]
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
              ({ id, name, isInterested }) =>
                !isInterested && <Tag key={id} text={name} />
            )}
          </Flex>
        </Flex>
      </Flex>
      <Text color={"firma.shade"} mt={"20px"}>
        MY SKILLS
      </Text>
      <Flex wrap={"wrap"} left={"-10px"} position={"relative"} mt={"10px"}>
        <Flex wrap={"wrap"}>
          {skills.map(({ id, name, wantToLearn }) => {
            if (!wantToLearn) {
              return <Tag key={id} text={name} />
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
            ({ id, name, wantToLearn }) =>
              wantToLearn && <Tag key={id} text={name} />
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
