import { Button, Divider, Flex, Spacer, Text } from "@chakra-ui/react"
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

export const ProjectPage = () => {
  const project = Route.useLoaderData()
  const [currentProjectMembers, setCurrentProjectMembers] = useState(true)
  const { user } = useAuth()
  const isMember = project.projectMembers.some(
    ({ userId }) => userId === user?.id
  )

  {
    /*Create state to manage modal open/close state,Open modal function / close modal function ,to manage when Apply Position button is clicked */
  }
  const [isOpen, setIsOpen] = useState(false)
  const openModal = () => {
    setIsOpen(true)
    setSubmitMessage("") // Reset submitMessage when opening modal
  }
  const closeModal = () => setIsOpen(false)

  // Create ref to submit form from "Submit" button
  const formRef = useRef<{ submitForm: () => void }>(null)
  const [submitMessage, setSubmitMessage] = useState("")
  const handleSubmit = () => {
    if (formRef.current) {
      formRef.current.submitForm()
    }
  }

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <PageContainer>
      <Flex align={"center"} w={"80%"} mt={"20px"}>
        <Link
          to={"/projects"}
          style={{ paddingRight: "10px", color: "#8385A4" }}
        >
          Projects
        </Link>

        <BsChevronRight size={16} />

        <Text pl={"10px"}>{project.name}</Text>
      </Flex>

      <Flex
        border={"1px solid #E9ECEF"}
        w={"80%"}
        my={"20px"}
        direction={"column"}
        p={"10px"}
      >
        {/* Project name, status and apply position btn? */}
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
            <Tag text={project.status} category={"projectStatus"} />

            {/* Check project status and number of open positions */}
            {project.status !== "COMPLETED" &&
              project.openPositionsOnProject.length > 0 && (
                // Create "Apply Position" button and call openModal function when it's clicked
                <Button ml={4} onClick={openModal}>
                  Apply Position
                </Button>
              )}
            {/* Starting create modal */}
            <Modal isOpen={isOpen} onClose={closeModal}>
              <ModalOverlay />
              <ModalContent borderRadius="8px">
                <ModalHeader
                  style={{
                    font: "Poppins",
                  }}
                >
                  Apply for position
                </ModalHeader>
                <ModalCloseButton />
                <ModalBody>
                  {/* Render ApplyPositionForm component inside modal body */}
                  <ApplyPositionForm
                    ref={formRef}
                    onSubmitMessage={setSubmitMessage}
                  />
                  {submitMessage && (
                    <Text color="green.500" mt={4}>
                      {submitMessage}
                    </Text>
                  )}
                </ModalBody>
                <ModalFooter /*justifyContent={"flex-start"}*/>
                  {/* Create close modal and submit modal button */}

                  <Button
                    variant={currentProjectMembers ? "white" : undefined}
                    onClick={closeModal}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    variant={"solid"}
                    onClick={handleSubmit}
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
            {/* <Text pr={4}>
              {typeof project.productOwner === "object"
                ? `${project.productOwner.firstName} ${project.productOwner.lastName}`
                : "-"}
            </Text> */}
          </Flex>

          <Flex shrink={0}>
            <Text color={"firma.shade"} pr={2}>
              Project manager:
            </Text>

            {/* Get active pm */}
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
