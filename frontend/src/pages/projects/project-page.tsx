import { useEffect } from "react"
import { Button, Divider, Flex, Spacer, Text } from "@chakra-ui/react"
import { Link } from "@tanstack/react-router"
import { PageContainer } from "../../components/page-container"
import { Tag } from "../../components/tag"
import { CreateTable } from "./components/create-table"
import { firstLetterToCapital } from "../../utils/first-letter-to-capital"
import { BsCalendar, BsChevronRight } from "react-icons/bs"
import { Route } from "../../routes/_auth/projects/$projectId"
import { Project } from "../../types/project"

export const ProjectPage = () => {
  const project = Route.useLoaderData()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  // Function to handle the application logic
  const handleApplyPosition = (project: Project) => {
    alert(`Applied to position in project: ${project.projectName}`)
    // TODO: application logic, e.g., API call
  }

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
        {/* Project name and status */}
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
            <Tag text={project.status} category={"status"} />
            {project.status.toLowerCase() === "ongoing" && (
              <Button
                bg="firma.blue"
                color="white"
                onClick={() => handleApplyPosition(project)}
                ml={4}
              >
                Apply Position
              </Button>
            )}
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
          <Flex align={"center"} wrap={"wrap"} py={1}>
            {project.startDate && (
              <>
                <BsCalendar color={"firma.shade"} size={16} />
                <Text color={"firma.shade"} px={2}>
                  Start:
                </Text>
                <Text
                  pr={4}
                >{`${new Date(project.startDate).toDateString()}`}</Text>
              </>
            )}
            {project.endDate && (
              <>
                <BsCalendar color={"firma.shade"} size={16} />
                <Text color={"firma.shade"} px={2}>
                  End:
                </Text>
                <Text
                  pr={4}
                >{`${new Date(project.endDate).toDateString()}`}</Text>
              </>
            )}
            {/* FIXME: add deadline once it's been decided on */}
            {/* {project.endDate && (
              <>
                <Flex shrink={0} align={"center"}>
                  <BsCalendar color={"#EA3C3C"} size={16} />
                  <Text color={"#EA3C3C"} px={2}>
                    Deadline: {`${new Date(project.endDate).toDateString()}`}
                  </Text>
                </Flex>
              </>
            )} */}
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
          {/* Tables */}
          <CreateTable
            data={project.projectMembers}
            topicTitle={"PROJECT MEMBERS"}
            text={""}
          />
          <CreateTable
            data={project.openPositionsOnProject}
            topicTitle={"OPEN POSITIONS"}
            text={""}
          />
        </Flex>
      </Flex>
    </PageContainer>
  )
}
