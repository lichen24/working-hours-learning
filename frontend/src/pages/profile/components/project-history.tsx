import { Route } from "@/routes/_auth/profile.$profileId"
import { Flex, Table, Tbody, Td, Text, Th, Thead, Tr } from "@chakra-ui/react"
import { ProjectDateTag, ProjectStatusTag } from "./project-history-tags"

export const ProjectHistory = () => {
  const { projectHistory } = Route.useLoaderData()
  const border = "1px solid #cbd5e0"
  const tableHeaders = [
    { title: "Project Name" },
    { title: "Status" },
    { title: "Role" },
    { title: "Date" },
  ]

  return (
    <Flex direction="column" w="full" mt="2%" gap="1rem">
      <Text color="firma.shade" fontWeight="medium">
        PROJECT HISTORY
      </Text>

      {projectHistory.length !== 0 ? (
        <Table w="100%" layout="auto">
          <Thead>
            <Tr bg="gray.100" h="3rem">
              {tableHeaders.map((header) => (
                <Th key={header.title} border={border}>
                  <Text
                    fontWeight="medium"
                    fontSize="sm"
                    textTransform="none"
                    color="firma.shade"
                  >
                    {header.title}
                  </Text>
                </Th>
              ))}
            </Tr>
          </Thead>

          <Tbody bg="gray.50">
            {projectHistory?.map((project) => (
              <Tr
                border={border}
                key={project.name}
                fontSize="sm"
                fontWeight="medium"
                color="firma.text"
              >
                <Td border={border}>{project.name}</Td>
                <Td border={border}>
                  <ProjectStatusTag status={project.status} />
                </Td>
                <Td border={border}>{project.roles}</Td>
                <Td border={border}>
                  <Flex w="full">
                    <ProjectDateTag dateText="From" date={project.joinedAt} />
                    <ProjectDateTag dateText="To" date={project.leftAt!} />
                  </Flex>
                </Td>
              </Tr>
            ))}
          </Tbody>
        </Table>
      ) : (
        <Text> No project history. </Text>
      )}
    </Flex>
  )
}
