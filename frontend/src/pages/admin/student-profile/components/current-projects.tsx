import { Route } from "@/routes/admin/students/$studentId"
import { Flex, Table, Tbody, Td, Text, Th, Thead, Tr } from "@chakra-ui/react"
import { Link } from "@tanstack/react-router"
import { ProjectTypeTag } from "./project-tags"

export const CurrentProjects = () => {
  const { currentProjects } = Route.useLoaderData()
  const border = "1px solid #E9ECEF"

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

      {currentProjects.length !== 0 ? (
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
            {currentProjects.map((project) => (
              <Tr key={project.name}>
                <Td border={border}>
                  <Link
                    to={"/admin/projects/$projectId"}
                    params={{ projectId: project.id }}
                  >
                    {project.name}
                  </Link>
                </Td>
                <Td border={border}>{project.roleNames.join(", ")}</Td>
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
