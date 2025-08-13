import { Breadcrumbs } from "@/components/breadcrumbs"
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
  const isMember = project.projectMembers.some(
    ({ userId }) => userId === user?.id
  )

  const openModal = () => {
    setIsOpen(true)
  }
  const closeModal = () => setIsOpen(false)

  const formRef = useRef<{ submitForm: () => void }>(null)

  const currentDate = new Date()
  const projectEndDate = project.endDate ? new Date(project.endDate) : null
  const isDeadlinePassed = projectEndDate && currentDate >= projectEndDate

  return (
    <PageContainer>
      <Flex align={"center"} w={"80%"} mt={"20px"}>
        <Breadcrumbs
          previousSegment="Projects"
          currentSegment={project.name}
        ></Breadcrumbs>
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

            {/*Button and Modal for "Apply Position" functionality. 
            Checks if the project is not completed and if there are open positions*/}
            {project.status !== "COMPLETED" &&
              !isDeadlinePassed &&
              project.openPositionsOnProject.length > 0 && (
                <Button ml={4} onClick={openModal}>
                  {/*Opens the modal when "Apply Position" is clicked*/}
                  Apply Position
                </Button>
              )}

            {/*Modal/popup window for applying to a position */}
            <Modal isOpen={isOpen} onClose={closeModal}>
              <ModalOverlay />
              <ModalContent borderRadius="8px">
                <ModalHeader style={{ font: "Poppins" }}>
                  Apply for position
                </ModalHeader>
                <ModalCloseButton />
                <ModalBody>
                  <ApplyPositionForm
                    ref={formRef} // Reference to trigger form submission
                    openPositions={project.openPositionsOnProject} // Pass openPositions to the form
                    closeModal={closeModal}
                  />
                </ModalBody>
                <ModalFooter justifyContent="center">
                  <Button variant={"white"} onClick={closeModal}>
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    // Calls form submission function from ApplyPositionForm
                    onClick={() => formRef.current?.submitForm()}
                  >
                    Submit
                  </Button>
                </ModalFooter>
              </ModalContent>
            </Modal>
          </Flex>
        </Flex>

        {/* product owner, scrum master, dates */}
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
                ({ userId, roles, status, firstName, lastName }) => {
                  if (
                    roles.some(
                      (role) => role.name.toLowerCase() === "scrum master"
                    ) &&
                    status.toLowerCase() === "active"
                  ) {
                    return (
                      <Text key={userId} pr={4}>
                        {firstName} {lastName}
                      </Text>
                    )
                  }
                }
              )
            ) : (
              <Text>-</Text>
            )}
          </Flex>

          <Spacer />

          {/* Start and end dates */}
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
          {dayjs(project.applicationDeadline) >= dayjs(currentDate) ? (
            <Flex align="center">
              <Icon as={BsCalendar} color="firma.red" mr={"4px"} />
              <Text color="firma.red">
                {"Application Deadline: " +
                  dayjs(project.applicationDeadline).format("DD-MM-YYYY")}
              </Text>
            </Flex>
          ) : (
            ""
          )}
        </Flex>

        <Divider />

        {/* From description to project status */}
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
              project.skillsInProject.map((technology) => {
                return <Tag key={technology.id} text={technology.name} />
              })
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

          {/* Tables */}
          {currentProjectMembers ? (
            <CreateTable
              data={project.projectMembers.filter((member) => !member.leftAt)}
              topicTitle={"PROJECT MEMBERS"}
              isMember={isMember}
            />
          ) : (
            <CreateTable
              data={project.projectMembers.filter((member) => member.leftAt)}
              topicTitle={"PROJECT MEMBERS"}
              isMember={isMember}
            />
          )}
          <CreateTable
            data={project.openPositionsOnProject.filter((pos) => {
              return pos.count > 0
            })}
            topicTitle={"OPEN POSITIONS"}
          />
        </Flex>
      </Flex>
    </PageContainer>
  )
}
