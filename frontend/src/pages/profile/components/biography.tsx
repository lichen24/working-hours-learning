import { useAuth } from "@/hooks/use-auth"
import type { RoleOnUser, SkillOnUser } from "@/types/user/response"
import { EditIcon } from "@chakra-ui/icons"
import { Button, Center, Divider, Flex, Text } from "@chakra-ui/react"
import { Link } from "@tanstack/react-router"
import { Tag } from "../../../components/tag"

interface Props {
  profileId: string
  bio?: string
  roles: RoleOnUser[]
  skills: SkillOnUser[]
}

export const Biography = ({ profileId, bio, roles, skills }: Props) => {
  const interestedRoles = roles.filter((role) => role.isInterested)
  const notInterestedRoles = roles.filter((role) => !role.isInterested)
  const mySkills = skills.filter((skill) => !skill.wantToLearn)
  const skillsToLearn = skills.filter((skill) => skill.wantToLearn)
  const { user } = useAuth()

  return (
    <Flex direction={"column"} pt={"20px"}>
      <Text color={"firma.shade"}>ABOUT ME</Text>

      <Text mt={"10px"} whiteSpace="pre-line">
        {bio}
      </Text>

      <Flex mt={"20px"}>
        <Flex direction={"column"}>
          <Text color={"firma.shade"}>INTERESTED IN ROLES</Text>

          {interestedRoles.length > 0 ? (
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
          ) : (
            <Text mt={"20px"}>No roles added.</Text>
          )}
        </Flex>

        <Center>
          <Divider orientation={"vertical"} mx={"20px"} color={"firma.shade"} />
        </Center>

        <Flex direction={"column"}>
          <Text color={"firma.shade"}>NOT INTERESTED IN ROLES</Text>

          {notInterestedRoles.length > 0 ? (
            <Flex
              wrap={"wrap"}
              left={"-10px"}
              position={"relative"}
              mt={"10px"}
            >
              {roles.map(
                ({ name, isInterested }) =>
                  !isInterested && <Tag key={name} text={name} />
              )}
            </Flex>
          ) : (
            <Text mt={"20px"}>No roles added.</Text>
          )}
        </Flex>
      </Flex>

      <Text color={"firma.shade"} mt={"20px"}>
        MY SKILLS
      </Text>

      <Flex wrap={"wrap"} left={"-10px"} position={"relative"} mt={"10px"}>
        {mySkills.length > 0 ? (
          <Flex wrap={"wrap"}>
            {skills.map(({ name, wantToLearn }) => {
              if (!wantToLearn) {
                return <Tag key={name} text={name} />
              }
            })}
          </Flex>
        ) : (
          <Text ml={"10px"} mt={"10px"}>
            No skills added.
          </Text>
        )}
      </Flex>

      <Text color={"firma.shade"} mt={"20px"}>
        SKILLS I WOULD LIKE TO LEARN
      </Text>

      <Flex justifyContent={"space-between"} mt={"20px"}>
        {skillsToLearn.length > 0 ? (
          <Flex wrap={"wrap"} left={"-10px"} position={"relative"}>
            {skills.map(
              ({ name, wantToLearn }) =>
                wantToLearn && <Tag key={name} text={name} />
            )}
          </Flex>
        ) : (
          <Text>No skills added.</Text>
        )}
      </Flex>
      {user?.id === profileId && (
        <Flex justifyContent="center" gap="20px" mt="40px">
          <Link to={"/profile/$profileId/edit"} params={{ profileId }}>
            <Button rightIcon={<EditIcon />} mt={"auto"}>
              Edit Profile
            </Button>
          </Link>
          <Link
            to={"/profile/$profileId/self-assessment"}
            params={{ profileId }}
          >
            <Button backgroundColor="firma.main" mt={"auto"}>
              Self-Assessment
            </Button>
          </Link>
          <Link
            to={"/profile/$profileId/peer-assessment"}
            params={{ profileId }}
          >
            <Button backgroundColor="firma.main" mt={"auto"}>
              Peer Assessment
            </Button>
          </Link>
          <Link
            to={"/profile/$profileId/change-password"}
            params={{ profileId }}
          >
            <Button backgroundColor="firma.main" mt={"auto"}>
              Change Password
            </Button>
          </Link>
        </Flex>
      )}
    </Flex>
  )
}
