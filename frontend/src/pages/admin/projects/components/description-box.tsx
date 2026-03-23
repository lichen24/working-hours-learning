import { Route } from "@/routes/admin/projects/$projectId"
import {
  Box,
  Button,
  Divider,
  Flex,
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  Text,
} from "@chakra-ui/react"
import { ProjectMemberTable } from "./project-members-table"
import { ProjectOpenPositionsTable } from "./project-open-positions-table"
import { projectTypeTag } from "./project-type-tag"

export const DescriptionBox = () => {
  const { project } = Route.useLoaderData()

  const currentMembers = project.projectMembers.filter((member) =>
    member.roles.some((role) => !role.leftAt)
  )

  const formerMembers = project.projectMembers.filter((member) =>
    member.roles.every((role) => role.leftAt)
  )

  return (
    <Box w="95%" border="1px" borderColor="#E9ECEF">
      <Flex>
        <Flex justifyContent="space-between" w="100%" my="20px" ml="5">
          <Box>
            <Text color="#8385A4">DESCRIPTION </Text>
            <Text
              fontWeight={"semibold"}
              fontSize="15"
              textAlign={"left"}
              mt="5"
              whiteSpace={"pre-line"}
            >
              {project.description}
            </Text>
          </Box>
        </Flex>
      </Flex>

      <Flex
        justifyContent="space-between"
        overflowX="auto"
        w={{ base: "90%", md: "85%" }}
        ml={{ base: 2, md: 5 }}
      >
        <Box w="full">
          <Text color="#8385A4" fontSize={{ base: "sm", md: "md" }}>
            SKILLS:
          </Text>
          <Flex flexWrap="wrap" gap={2} mt={1}>
            {project.skillsInProject.map((t) => (
              <Button
                key={t.id}
                bg="#F8F9FA"
                borderColor="#E9ECEF"
                textColor="black"
                size={{ base: "sm", md: "md" }}
                fontSize={{ base: "xs", md: "sm" }}
              >
                {t.name}
              </Button>
            ))}
          </Flex>
        </Box>
      </Flex>

      <Flex>
        <Flex justifyContent="space-between" w="100%" my="20px" ml="5">
          <Box>
            <Text color="#8385A4">PROJECT TYPE </Text>
            <Flex mt="2" pr={"2"}>
              {projectTypeTag({ type: project.type })}
            </Flex>
          </Box>
        </Flex>
      </Flex>
      <Flex alignContent={"center"}>
        <Divider w="80%" ml="20" />
      </Flex>

      <Flex justifyContent="space-between" w="100%" my="20px" ml="5">
        <Box>
          <Tabs size={"mg"} variant={"solid-rounded"}>
            <TabList gap="2">
              <Flex mt="3">
                <Text color="#8385A4">PROJECT MEMBERS </Text>
              </Flex>
              <Flex>
                <Tab
                  borderRadius="full"
                  backgroundColor="white"
                  textColor="firma.main"
                  margin="4px"
                  p="1"
                  pl="3"
                  pr="3"
                  fontWeight={"light"}
                  fontSize={"16"}
                  border="1px solid #6473FF"
                  _selected={{
                    backgroundColor: "firma.main",
                    textColor: "white",
                  }}
                >
                  Current
                </Tab>
                <Tab
                  borderRadius="full"
                  backgroundColor="white"
                  textColor="firma.main"
                  margin="4px"
                  p="1"
                  pl="3"
                  pr="3"
                  fontWeight={"light"}
                  fontSize={"16"}
                  border="1px solid #6473FF"
                  _selected={{
                    backgroundColor: "firma.main",
                    textColor: "white",
                  }}
                >
                  Former
                </Tab>
              </Flex>
            </TabList>
            <TabPanels>
              <TabPanel>
                <Box>
                  <Flex>
                    <ProjectMemberTable
                      members={currentMembers}
                      status={"current"}
                      projectId={project.id}
                    />
                  </Flex>
                </Box>
              </TabPanel>
              <TabPanel>
                <Box>
                  <Flex>
                    <ProjectMemberTable
                      members={formerMembers}
                      status={"former"}
                    />
                  </Flex>
                </Box>
              </TabPanel>
            </TabPanels>
          </Tabs>
        </Box>
      </Flex>
      <Flex alignContent={"center"}>
        <Divider w="80%" ml="20" />
      </Flex>

      <Flex>
        <Flex justifyContent="space-between" w="100%" my="20px" ml="5" mb="10">
          <Box>
            <Text color="#8385A4">OPEN POSITION </Text>
            <Flex mt="2" pr={"2"}>
              <ProjectOpenPositionsTable
                openPositions={project.openPositionsOnProject}
              />
            </Flex>
          </Box>
        </Flex>
      </Flex>
    </Box>
  )
}
