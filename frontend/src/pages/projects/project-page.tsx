import { Breadcrumbs } from "@/components/breadcrumbs"
import { ProjectMemberStatus } from "@/types/project/enums"
import { ProjectMemberOnProject } from "@/types/project/response"
import {
  Button,
  Divider,
  Flex,
  Icon,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Spacer,
  Text,
} from "@chakra-ui/react"
import dayjs from "dayjs"
import { useRef, useState } from "react"
import { BsCalendar } from "react-icons/bs"
import { PageContainer } from "../../components/page-container"
import { Tag } from "../../components/tag"
import { useAuth } from "../../hooks/use-auth"
import { Route } from "../../routes/_auth/projects/$projectId"
import { ApplyPositionForm } from "./components/apply-position-form"
import { CreateTable } from "./components/create-table"

export const ProjectPage = () => {
  const { project } = Route.useLoaderData()
  const [currentProjectMembers, setCurrentProjectMembers] = useState(true)
  const { user } = useAuth()
  const [isOpen, setIsOpen] = useState(false)
  const formRef = useRef<{ submitForm: () => void }>(null)

  const isMember = project.projectMembers.some(
    ({ userId }) => userId === user?.id
  )

  const openModal = () => setIsOpen(true)
  const closeModal = () => setIsOpen(false)

  const currentDate = new Date()
  const projectEndDate = project.endDate ? new Date(project.endDate) : null
  const isDeadlinePassed = projectEndDate && currentDate >= projectEndDate

  const groupedMembers = project.projectMembers.reduce(
    (acc, member: ProjectMemberOnProject) => {
      if (!acc[member.userId]) acc[member.userId] = member
      return acc
    },
    {} as Record<string, ProjectMemberOnProject>
  )

  const currentMembers: ProjectMemberOnProject[] = Object.values(groupedMembers)
    .map((member) => {
      const activeRoles = member.roles.filter(
        (role) => role.status === ProjectMemberStatus.ACTIVE
      )
      if (!activeRoles.length) return null

      return {
        ...member,
        roles: activeRoles,
      }
    })
    .filter(Boolean) as ProjectMemberOnProject[]

  const formerMembers: ProjectMemberOnProject[] = Object.values(groupedMembers)
    .map((member) => {
      const inactiveRoles = member.roles.filter(
        (role) => role.status === ProjectMemberStatus.INACTIVE
      )
      if (!inactiveRoles.length) return null

      return {
        ...member,
        roles: inactiveRoles,
      }
    })
    .filter(Boolean) as ProjectMemberOnProject[]

  return (
    <PageContainer>
      <Flex align={"center"} w={"80%"} mt={"20px"}>
        <Breadcrumbs previousSegment="Projects" currentSegment={project.name} />
      </Flex>

      <Flex
        border={"1px solid #E9ECEF"}
        w={"80%"}
        my={"20px"}
        direction={"column"}
        p={"10px"}
      >
        <Flex
          align={"center"}
          justifyContent={"space-between"}
          w={"full"}
          p={"10px"}
          pb={0}
        >
          <Text fontSize={"36px"} fontWeight={700} p={"10px"}>
            {project.name}
          </Text>

          <Flex align={"center"}>
            <Tag
              text={isDeadlinePassed ? "COMPLETED" : project.status}
              category={"projectStatus"}
            />

            {project.status !== "COMPLETED" &&
              !isDeadlinePassed &&
              project.openPositionsOnProject.length > 0 && (
                <Button ml={4} onClick={openModal}>
                  Apply Position
                </Button>
              )}

            <Modal isOpen={isOpen} onClose={closeModal}>
              <ModalOverlay />
              <ModalContent borderRadius="8px">
                <ModalHeader style={{ font: "Poppins" }}>
                  Apply for position
                </ModalHeader>
                <ModalCloseButton />
                <ModalBody>
                  <ApplyPositionForm
                    ref={formRef}
                    openPositions={project.openPositionsOnProject}
                    closeModal={closeModal}
                  />
                </ModalBody>
                <ModalFooter justifyContent="center">
                  <Button variant={"white"} onClick={closeModal}>
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    onClick={() => formRef.current?.submitForm()}
                  >
                    Submit
                  </Button>
                </ModalFooter>
              </ModalContent>
            </Modal>
          </Flex>
        </Flex>

        <Flex align={"center"} w={"100%"} wrap={"wrap"} p={"20px"} pt={0}>
          <Flex shrink={0}>
            <Text color={"firma.shade"} pr={2}>
              Project Owner:
            </Text>
            <Text pr={4}>{project.projectOwner}</Text>
          </Flex>

          <Flex shrink={0}>
            <Text color={"firma.shade"} pr={2}>
              Scrum master:
            </Text>

            {project.projectMembers.length ? (
              project.projectMembers.map(
                ({ userId, roles, firstName, lastName }) => {
                  // Check if this user has at least one active "scrum master" role
                  const hasActiveScrumMaster = roles.some(
                    (role) =>
                      role.name.toLowerCase() === "scrum master" &&
                      role.status.toLowerCase() === "active"
                  )

                  if (hasActiveScrumMaster) {
                    return (
                      <Text key={userId} pr={4}>
                        {firstName} {lastName}
                      </Text>
                    )
                  }
                  return null
                }
              )
            ) : (
              <Text>-</Text>
            )}
          </Flex>

          <Spacer />

          <Flex align={"center"} wrap={"wrap"} py={1}>
            {project.startDate && (
              <>
                <BsCalendar color={"#8385A4"} size={16} />
                <Text color={"firma.shade"} px={2}>
                  Start:
                </Text>
                <Text pr={4}>
                  {dayjs(project.startDate).format("DD-MM-YYYY")}
                </Text>
              </>
            )}

            {project.endDate && (
              <>
                <BsCalendar color={"#8385A4"} size={16} />
                <Text color={"firma.shade"} px={2}>
                  End:
                </Text>
                <Text pr={4}>
                  {dayjs(project.endDate).format("DD-MM-YYYY")}
                </Text>
              </>
            )}
          </Flex>

          {dayjs(project.applicationDeadline) >= dayjs(currentDate) && (
            <Flex align="center">
              <Icon as={BsCalendar} color="firma.red" mr={"4px"} />
              <Text color="firma.red">
                {"Application Deadline: " +
                  dayjs(project.applicationDeadline).format("DD-MM-YYYY")}
              </Text>
            </Flex>
          )}
        </Flex>

        <Divider />

        <Flex direction={"column"} w={"full"} p={"20px"}>
          <Text color={"firma.shade"} py={"5px"}>
            DESCRIPTION
          </Text>
          <Text fontWeight={500}>
            {project.description ?? "Coming soon..."}
          </Text>

          <Text color={"firma.shade"} pt={"10px"} py={"5px"} mt={"20px"}>
            LANGUAGE
          </Text>
          <Text fontWeight={500}>
            {project.languages.length
              ? project.languages.map(({ name }) => name).join(", ")
              : "Not yet specified"}
          </Text>

          <Text color={"firma.shade"} pt={"10px"} py={"5px"} mt={"20px"}>
            TECHNOLOGIES
          </Text>
          <Flex wrap={"wrap"} left={"-10px"} position={"relative"}>
            {project.skillsInProject.length ? (
              project.skillsInProject.map((tech) => (
                <Tag key={tech.id} text={tech.name} />
              ))
            ) : (
              <Text ml={"10px"}>Not yet selected</Text>
            )}
          </Flex>

          <Text color={"firma.shade"} pt={"10px"} py={"5px"} mt={"20px"}>
            PROJECT TYPE
          </Text>
          <Flex wrap={"wrap"} left={"-10px"} position={"relative"}>
            <Tag text={project.type ?? ""} />
          </Flex>

          <Divider pt={"30px"} />

          <Flex align={"center"} mt={"20px"}>
            <Text color={"firma.shade"}>PROJECT MEMBERS</Text>
            <Button
              ml={"15px"}
              size={"sm"}
              variant={currentProjectMembers ? undefined : "white"}
              onClick={() => setCurrentProjectMembers(true)}
            >
              Current
            </Button>
            <Button
              ml={"5px"}
              size={"sm"}
              variant={currentProjectMembers ? "white" : undefined}
              onClick={() => setCurrentProjectMembers(false)}
            >
              Former
            </Button>
          </Flex>

          {currentProjectMembers ? (
            <CreateTable
              data={currentMembers}
              topicTitle={"PROJECT MEMBERS"}
              isMember={isMember}
            />
          ) : (
            <CreateTable
              data={formerMembers}
              topicTitle={"PROJECT MEMBERS"}
              isMember={isMember}
            />
          )}

          <CreateTable
            data={project.openPositionsOnProject.filter((pos) => pos.count > 0)}
            topicTitle={"OPEN POSITIONS"}
          />
        </Flex>
      </Flex>
    </PageContainer>
  )
}
