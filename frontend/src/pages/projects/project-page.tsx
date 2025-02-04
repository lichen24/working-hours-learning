import { Button, Divider, Flex, Spacer, Text, Icon } from "@chakra-ui/react"
import { useRef } from "react"
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
} from "@chakra-ui/react"
import { Link } from "@tanstack/react-router"
import { useEffect, useState } from "react"
import { BsCalendar, BsChevronRight } from "react-icons/bs"
import { PageContainer } from "../../components/page-container"
import { Tag } from "../../components/tag"
import { useAuth } from "../../hooks/use-auth"
import { Route } from "../../routes/_auth/projects/$projectId"
import { dateFormat } from "../../utils/date-utils"
import { CreateTable } from "./components/create-table"
import { ApplyPositionForm } from "./components/apply-position-form"
import { sendProjectApplication } from "../../services/API/project"
import { Breadcrumbs } from "@/components/breadcrumbs"

export const ProjectPage = () => {
  const project = Route.useLoaderData()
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
  const [submitMessage, setSubmitMessage] = useState<string>("")
  const currentDate = new Date()
  const projectEndDate = project.endDate ? new Date(project.endDate) : null
  const isDeadlinePassed = projectEndDate && currentDate >= projectEndDate

  // process data after submit button is pressed
  const handleSubmit = (
    applicationText: string,
    positionId: string,
    priority: string
  ) => {
    // get available position from backend
    //const position = project.openPositionsOnProject[0]
    const position = project.openPositionsOnProject.find(
      (pos) => pos.id === positionId
    )

    if (!position) {
      setSubmitMessage("Position not found.")
      return
    }
    const data = {
      openPositionId: positionId,
      body: applicationText,
      role: position.role,
      priority: priority === "high" ? 2 : priority === "medium" ? 1 : 0,
    }

    sendProjectApplication(data)
      .then(() => {
        setSubmitMessage("Application submitted successfully!")
      })
      .catch(() => {
        setSubmitMessage("Failed to submit application.")
      })
  }
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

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

        {/* product owner, project manager, dates */}
        <Flex align={"center"} w={"100%"} wrap={"wrap"} p={"20px"} pt={0}>
          <Flex shrink={0}>
            <Text color={"firma.shade"} pr={2}>
              Product Owner:
            </Text>
            {/* FIXME: add product owner once it's made */}
          </Flex>

          <Flex shrink={0}>
            <Text color={"firma.shade"} pr={2}>
              Project manager:
            </Text>
            {project.projectMembers.length ? (
              project.projectMembers.map(
                ({ userId, roles, status, firstName, lastName }) => {
                  if (
                    roles.some(
                      (role) => role.toLowerCase() === "project manager"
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
                <Text pr={4}>{dateFormat(project.startDate)}</Text>
              </>
            )}

            {project.endDate && (
              <>
                <BsCalendar color={"#8385A4"} size={16} />
                <Text color={"firma.shade"} px={2}>
                  End:
                </Text>
                <Text pr={4}>{dateFormat(project.endDate)}</Text>
              </>
            )}
          </Flex>
          <Flex align="center">
            <Icon as={BsCalendar} color="firma.red" mr={"4px"} />
            {/* TODO once data is in backend */}
            <Text color="firma.red">
              Application Deadline:{" "}
              {project.endDate ? dateFormat(project.endDate) : "N/A"}
            </Text>
          </Flex>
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
                return <Tag key={technology} text={technology} />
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
              data={project.projectMembers}
              topicTitle={"PROJECT MEMBERS"}
              isMember={isMember}
            />
          ) : (
            <CreateTable
              data={[]}
              topicTitle={"PROJECT MEMBERS"}
              isMember={isMember}
            />
          )}
          <CreateTable
            data={project.openPositionsOnProject}
            topicTitle={"OPEN POSITIONS"}
          />
        </Flex>
      </Flex>
    </PageContainer>
  )
}
