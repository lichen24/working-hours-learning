import { Route } from "@/routes/_auth/profile.$profileId"
import { Flex, Table, Tbody, Td, Text, Th, Thead, Tr } from "@chakra-ui/react"
import { ProjectTypeTag } from "./project-type-tag"
import { useQuery } from "@tanstack/react-query"
import { roleAPI } from "@/services/API/role"

export const CurrentProjects = () => {
  const { projects } = Route.useLoaderData()
  const border = "1px solid #E9ECEF"

  const { data: roles } = useQuery({
    queryKey: ["roles"],
    queryFn: () => roleAPI.getAll(),
  })

  const roleMap = new Map(roles?.data.map((role) => [role.id, role.name]) ?? [])

  const tableHeaders = [
    { title: "Project Name" },
    { title: "Role" },
    { title: "Project Type" },
    { title: "Starting Date" },
  ]

  return (
    <Flex direction="column" w="full" gap="1rem" mt="2%">
      <Text color="firma.shade" fontWeight="medium">
        OWN PROJECTS
      </Text>

      {projects.length !== 0 ? (
        <Table w="100%" layout="auto" fontWeight="medium">
          <Thead>
            <Tr bg="#ECECEC" color="firma.shade" border={border} h="3rem">
              {tableHeaders.map((header) => (
                <Th
                  color="firma.shade"
                  fontWeight="medium"
                  fontSize="sm"
                  textTransform="none"
                  key={header.title}
                >
                  {header.title}
                </Th>
              ))}
            </Tr>
          </Thead>

          <Tbody bg="white">
            {projects.map((project) => (
              <Tr key={project.name}>
                <Td border={border}>{project.name}</Td>
                <Td border={border}>
                  {project.roles.map((roleId) => roleMap.get(roleId))}
                </Td>
                <Td border={border}>
                  <ProjectTypeTag type={project.type} />
                </Td>
                <Td border={border}>
                  {new Date(project.joinedAt).toLocaleDateString()}
                </Td>
              </Tr>
            ))}
          </Tbody>
        </Table>
      ) : (
        <Text>No current projects found.</Text>
      )}
    </Flex>
  )
}
