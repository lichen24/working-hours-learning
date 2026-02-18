import { Route } from "@/routes/admin/projects/$projectId"
import {
  Box,
  Button,
  Divider,
  Flex,
  Heading,
  Img,
  Text,
  useToast,
} from "@chakra-ui/react"
import { useNavigate } from "@tanstack/react-router"
import dayjs from "dayjs"
import { useState } from "react"
import RegisterCalender from "../../../../assets/register-calendar.png"
import { ConfirmationModal } from "../../components/confirmation-modal"
import { EndProjectModal } from "./end-project-modal"
import { ProjectModal } from "./project-modal"
import { projectStatusTag } from "./project-status-tag"

export const InfoBox = () => {
  const { project } = Route.useLoaderData()
  const toast = useToast()

  const navigate = useNavigate()
  const [modalOpen, setModalOpen] = useState(false)

  const [archiveConfirmOpen, setArchiveConfirmOpen] = useState(false)
  const [endProjectOpen, setEndProjectOpen] = useState(false)

  const handleProjectApplications = () => {
    navigate({ to: `/admin/projects/applications/${project.id}` })
  }

  const handleArchiveClick = () => {
    setArchiveConfirmOpen(true)
  }

  const handleArchiveConfirm = () => {
    console.log("Project archived", project.id)
    setArchiveConfirmOpen(false)
  }

  const handleEndButton = () => {
    setEndProjectOpen(true)
  }

  // Filter members
  const currentMembers = project.projectMembers.filter((m) =>
    m.roles.some((r) => r.leftAt === null)
  )

  const formerMembers = project.projectMembers.filter((m) =>
    m.roles.every((r) => r.leftAt !== null)
  )

  return (
    <Box w="95%">
      <Heading fontWeight={600} fontSize="35px" />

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
          <Box pb={"5"}>
            <Text color="#8385A4">Scrum master:</Text>
            <Text mt={"3"}>{project.scrumMaster ?? "-"}</Text>
          </Box>
        </Flex>
        <Box px="15px">
          <Text> </Text>
        </Box>
      </Flex>

      <Flex border="1px" mt="10" borderColor="#E9ECEF" direction="column">
        <Flex justifyContent="space-between" w="100%" my="20px">
          <Flex ml="5" w="50%">
            <Text>Project Start</Text>
          </Flex>
          <Flex mr="5" w="35%">
            <Img src={RegisterCalender} mr="2" />
            {dayjs(project.startDate).format("DD-MM-YYYY")}
          </Flex>
        </Flex>

        <Divider w="85%" alignSelf={"center"} />

        <Flex justifyContent="space-between" w="100%" my="20px">
          <Flex ml="5" w="50%">
            <Text>Project End</Text>
          </Flex>
          <Flex mr="5" w="35%">
            <Img src={RegisterCalender} mr="2" />
            {project.endDate
              ? dayjs(project.endDate).format("DD-MM-YYYY")
              : " - "}
          </Flex>
        </Flex>

        <Divider w="85%" alignSelf={"center"} />

        <Flex justifyContent="space-between" w="100%" my="20px">
          <Flex ml="5" w="50%">
            <Text>Deadline</Text>
          </Flex>
          <Flex mr="5" w="35%">
            <Img src={RegisterCalender} mr="2" />
            {dayjs(project.deadLine).format("DD-MM-YYYY")}
          </Flex>
        </Flex>

        <Divider w="85%" alignSelf={"center"} />

        <Flex justifyContent="space-between" w="100%" my="20px">
          <Flex ml="5" w="50%">
            <Text>Languages</Text>
          </Flex>
          <Flex mr="5" alignItems={"start"}>
            <Text>
              {project.languages
                .map(
                  (lang) =>
                    lang.name.charAt(0).toUpperCase() + lang.name.slice(1)
                )
                .join(", ")}
            </Text>
          </Flex>
        </Flex>

        <Divider w="85%" alignSelf={"center"} />

        <Flex justifyContent="space-between" w="100%" my="20px">
          <Flex ml="5" w="50%">
            {project.status === "COMPLETED" ? (
              <Text>Former Members</Text>
            ) : (
              <Text>Current Members</Text>
            )}
          </Flex>
          <Flex mr="5" alignItems="start">
            <Text>
              {project.status === "COMPLETED"
                ? formerMembers.length
                : currentMembers.length}
            </Text>
          </Flex>
        </Flex>
      </Flex>

      <Flex mt="7" ml="8" gap={"5"} w="100%">
        <Flex>
          <Button p="6" onClick={() => setModalOpen(true)}>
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
          <Button p="6" onClick={handleEndButton}>
            {" "}
            End project
          </Button>
        </Flex>
      </Flex>

      <Flex mt="5" ml="4" width={"100%"}>
        <Button p="6" onClick={handleArchiveClick}>
          Archive project
        </Button>
        <Button p="6" onClick={handleProjectApplications}>
          Project Applications
        </Button>
      </Flex>
      {archiveConfirmOpen && (
        <ConfirmationModal
          closeModal={setArchiveConfirmOpen}
          onSave={handleArchiveConfirm}
          title="Archive project"
          action="archive"
          subject="this project"
        />
      )}
      {endProjectOpen && (
        <EndProjectModal
          projectId={project.id}
          closeModal={setEndProjectOpen}
        />
      )}
    </Box>
  )
}
