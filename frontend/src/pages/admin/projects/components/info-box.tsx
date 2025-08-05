import { Route } from "@/routes/admin/projects/$projectId"
import {
  Box,
  Button,
  Divider,
  Flex,
  Heading,
  Img,
  Text,
} from "@chakra-ui/react"
import { useNavigate } from "@tanstack/react-router"
import dayjs from "dayjs"
import { useState } from "react"
import RegisterCalender from "../../../../assets/register-calendar.png"
import { ProjectModal } from "./project-modal"
import { projectStatusTag } from "./project-status-tag"

export const InfoBox = () => {
  const { project } = Route.useLoaderData()

  const navigate = useNavigate()

  const handleProjectApplications = () => {
    navigate({ to: `/admin/projects/applications/${project.id}` })
  }

  const [modalOpen, setModalOpen] = useState(false)

  return (
    <Box w="95%">
      <Heading fontWeight={600} fontSize="35px"></Heading>

      <Flex border="1px" borderColor="#E9ECEF" direction="column">
        <Flex justifyContent="space-between" w="100%" my="20px">
          <Flex ml={"5"} mt={"1"} w={"60"}>
            <Box>
              <Text color="#8385A4">Project Owner: </Text>
              <Text fontSize="large" mt="3">
                {project.projectOwner}
              </Text>
            </Box>
          </Flex>
          <Flex pr={"2"}>{projectStatusTag({ status: project.status })}</Flex>
        </Flex>
        <Divider w="85%" alignSelf={"center"} />
        <Flex ml={"5"} mt={"5"}>
          <Box>
            <Text color="#8385A4">Scrum master:</Text>
            <Text fontSize="large" mt="3" mb="4">
              {"TODO"}
            </Text>
          </Box>
        </Flex>
        <Box px="15px">
          <Text> </Text>
        </Box>
      </Flex>

      <Flex border="1px" mt="10" borderColor="#E9ECEF" direction="column">
        <Flex justifyContent="space-between" w="100%" my="20px" p={""}>
          <Flex ml="5" w="50%">
            <Text>Project Start</Text>
          </Flex>
          <Flex mr="5" w="35%">
            <Img src={RegisterCalender} mr="2" />
            {dayjs(project.startDate).format("DD-MM-YYYY")}
          </Flex>
        </Flex>

        <Divider w="85%" alignSelf={"center"} />

        <Flex justifyContent="space-between" w="100%" my="20px" p={""}>
          <Flex ml="5" w="50%">
            <Text>Project End</Text>
          </Flex>
          <Flex mr="5" w="35%">
            <Img src={RegisterCalender} mr="2" />
            {project.endDate && dayjs(project.endDate).format("DD-MM-YYYY")}
            {" - "}
          </Flex>
        </Flex>

        <Divider w="85%" alignSelf={"center"} />

        <Flex justifyContent="space-between" w="100%" my="20px" p={""}>
          <Flex ml="5" w="50%">
            <Text>Deadline</Text>
          </Flex>
          <Flex mr="5" w="35%">
            <Img src={RegisterCalender} mr="2" />
            {dayjs(project.deadLine).format("DD-MM-YYYY")}
          </Flex>
        </Flex>

        <Divider w="85%" alignSelf={"center"} />

        <Flex justifyContent="space-between" w="100%" my="20px" p={""}>
          <Flex ml="5" w="50%">
            <Text>Languages</Text>
          </Flex>
          <Flex mr="5" alignItems={"start"}>
            {project.languages.map((language, index) => (
              <Text key={language.lang}>
                {language.name.charAt(0).toUpperCase()}
                {language.name.slice(1)}
                {project.languages.length - 1 !== index && ","}
              </Text>
            ))}
          </Flex>
        </Flex>

        <Divider w="85%" alignSelf={"center"} />

        <Flex justifyContent="space-between" w="100%" my="20px" p={""}>
          <Flex ml="5" w="50%">
            {project.status === "COMPLETED" ? (
              <Text> Former Members</Text>
            ) : (
              <Text> Current Members</Text>
            )}
          </Flex>
          <Flex mr="5" alignItems={"start"}>
            <Text>
              {project.status === "COMPLETED"
                ? project.projectMembers.length
                : project.memberCount}
            </Text>
          </Flex>
        </Flex>
      </Flex>

      <Flex mt="7" ml="8" gap={"5"} w="100%" p={""}>
        <Flex>
          <Button p="6" onClick={() => setModalOpen(true)}>
            {" "}
            Edit project
          </Button>
          {modalOpen && (
            <ProjectModal
              closeModal={setModalOpen}
              projectId={project.id}
              title={"Edit a project"}
            />
          )}
        </Flex>
        <Flex>
          <Button p="6"> Delete project</Button>
        </Flex>
      </Flex>
      <Flex mt="5" ml="20" width={"100%"}>
        <Button p="6" onClick={handleProjectApplications}>
          {" "}
          Project Applications
        </Button>
      </Flex>
    </Box>
  )
}
