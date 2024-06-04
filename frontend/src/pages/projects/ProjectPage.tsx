import { useEffect } from "react"
import PageContainer from "../../components/PageContainer"
import { Divider, Flex, Spacer, Text } from "@chakra-ui/react"
import { Tag } from "../../components/Tag"
import { CreateTable } from "./components/CreateTable"
import { Link } from "@tanstack/react-router"
import { CalendarIcon, ChevronRightIcon } from "@chakra-ui/icons"

import { Route } from "../../routes/projects/$projectId"

export default function ProjectPage() {
  /*
  When you click on a project, you will be redirected to the ProjectPage
  /projects/$projectId
  */

  const project = Route.useLoaderData()

  useEffect(() => {
    window.scrollTo(0, 0)
    console.log(project)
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
        <ChevronRightIcon boxSize={4} />
        <Text pl={"10px"}>{project.projectName}</Text>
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
            {project.projectName}
          </Text>

          <Tag text={project.projectStatus} gategory={"projectStatus"} />
        </Flex>

        {/* product owner, project manager, dates */}
        <Flex align={"center"} w={"100%"} wrap={"wrap"} p={"20px"} pt={0}>
          <Flex shrink={0}>
            <Text color={"firma.shade"} pr={2}>
              Product Owner:
            </Text>
            {/* TODO: */}
            <Text pr={4}>
              {typeof project.productOwner === "object"
                ? `${project.productOwner.firstName} ${project.productOwner.lastName}`
                : "-"}
            </Text>
          </Flex>
          <Flex shrink={0}>
            <Text color={"firma.shade"} pr={2}>
              Project manager:
            </Text>
            {project.projectMembers?.length ?? 0 > 0 ? (
              project.projectMembers?.map((member) => {
                if (
                  member.role === "Project Manager" &&
                  member.status === "Active"
                ) {
                  return (
                    <Text key={member.id} pr={4}>
                      {member.firstName} {member.lastName}
                    </Text>
                  )
                }
              })
            ) : (
              <Text>-</Text>
            )}
          </Flex>

          <Spacer />

          <Flex align={"center"} wrap={"wrap"} py={1}>
            {project.startDate && (
              <>
                <CalendarIcon color={"firma.shade"} />
                <Text color={"firma.shade"} px={2}>
                  Start:
                </Text>
                <Text pr={4}>{project.startDate}</Text>
              </>
            )}

            {project.endDate && (
              <>
                <CalendarIcon color={"firma.shade"} />
                <Text color={"firma.shade"} px={2}>
                  End:
                </Text>
                <Text pr={4}>{project.endDate}</Text>
              </>
            )}

            {project.deadline && (
              <>
                <Flex shrink={0} align={"center"}>
                  <CalendarIcon color={"#EA3C3C"} />
                  <Text color={"#EA3C3C"} px={2}>
                    Deadline: {project.deadline}
                  </Text>
                </Flex>
              </>
            )}
          </Flex>
        </Flex>

        <Divider />

        {/* From description to project status  */}
        <Flex direction={"column"} w={"full"} p={"20px"}>
          <Text color={"firma.shade"} py={"5px"}>
            DESCRIPTION
          </Text>
          <Text fontWeight={500}>
            {project.description || "Coming soon..."}
          </Text>

          <Text color={"firma.shade"} pt={"10px"} py={"5px"} mt={"20px"}>
            LANGUAGE
          </Text>
          <Text fontWeight={500}>
            {project.languages.length > 0
              ? project.languages
              : "Not yet specified"}
          </Text>

          <Text color={"firma.shade"} pt={"10px"} py={"5px"} mt={"20px"}>
            TECHNOLOGIES
          </Text>
          <Flex wrap={"wrap"} left={"-10px"} position={"relative"}>
            {project.technologies.length > 0 ? (
              project.technologies.map((technology) => (
                <Tag key={technology} text={technology} />
              ))
            ) : (
              <Text ml={"10px"}>Not yet selected</Text>
            )}
          </Flex>

          <Text color={"firma.shade"} pt={"10px"} py={"5px"} mt={"20px"}>
            PROJECT TYPE
          </Text>
          <Flex wrap={"wrap"} left={"-10px"} position={"relative"}>
            <Tag text={project.projectType ?? ""} />
          </Flex>

          <Divider pt={"30px"} />

          {/* Tables */}
          <CreateTable
            data={project.projectMembers}
            topic={"PROJECT MEMBERS"}
          />
          <CreateTable data={project.openPositions} topic={"OPEN POSITIONS"} />
        </Flex>
      </Flex>
    </PageContainer>
  )
}
