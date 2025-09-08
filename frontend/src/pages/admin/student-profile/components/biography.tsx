import { Route } from "@/routes/admin/students/$studentId"
import { Flex, Text } from "@chakra-ui/react"
import { Tag } from "../../../../components/tag"

export const Biography = () => {
  const { user } = Route.useLoaderData()

  const interestedRoles = user.roles.filter((role) => role.isInterested)
  const notInterestedRoles = user.roles.filter((role) => !role.isInterested)
  const skills = user.skills.filter((skill) => !skill.wantToLearn)
  const skillsToLearn = user.skills.filter((skill) => skill.wantToLearn)

  return (
    <Flex direction={"column"} gap={3} w="full">
      <Flex
        direction="column"
        p="10px"
        border={"1px"}
        borderColor={"firma.divider"}
      >
        <Text color={"firma.shade"}>BIO</Text>
        <Text>{user.bio ?? "No bio added"}</Text>
      </Flex>

      <Flex w="100%" gap={2}>
        <Flex
          direction="column"
          p="10px"
          border={"1px"}
          borderColor={"firma.divider"}
          w="50%"
        >
          <Text color={"firma.shade"}>INTERESTED IN ROLES</Text>

          {interestedRoles.length > 0 ? (
            <Flex wrap={"wrap"}>
              {interestedRoles.map((r) => (
                <Tag key={r.name} text={r.name} />
              ))}
            </Flex>
          ) : (
            "No roles added"
          )}
        </Flex>

        <Flex
          direction={"column"}
          p="10px"
          border={"1px"}
          borderColor={"firma.divider"}
          w="50%"
        >
          <Text color={"firma.shade"}>NOT INTERESTED IN ROLES</Text>

          {notInterestedRoles.length > 0 ? (
            <Flex wrap={"wrap"}>
              {notInterestedRoles.map((r) => (
                <Tag key={r.name} text={r.name} />
              ))}
            </Flex>
          ) : (
            "No roles added"
          )}
        </Flex>
      </Flex>

      <Flex w="100%" gap={2}>
        <Flex
          direction="column"
          p="10px"
          border={"1px"}
          borderColor={"firma.divider"}
          w="50%"
        >
          <Text color={"firma.shade"}>SKILLS</Text>
          {skills.length > 0 ? (
            <Flex wrap={"wrap"}>
              {skills.map((s) => (
                <Tag key={s.name} text={s.name} />
              ))}
            </Flex>
          ) : (
            "No skills added"
          )}
        </Flex>

        <Flex
          direction="column"
          p="10px"
          border={"1px"}
          borderColor={"firma.divider"}
          w="50%"
        >
          <Text color={"firma.shade"}>SKILLS THEY WOULD LIKE TO LEARN</Text>
          {skills.length > 0 ? (
            <Flex wrap={"wrap"}>
              {skillsToLearn.map((s) => (
                <Tag key={s.name} text={s.name} />
              ))}
            </Flex>
          ) : (
            "No skills added"
          )}
        </Flex>
      </Flex>
    </Flex>
  )
}
