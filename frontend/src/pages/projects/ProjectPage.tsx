import { useEffect, useState } from "react"
import PageContainer from "../../components/PageContainer"
import { Divider, Flex, Spacer, Text } from "@chakra-ui/react"
import { Tag } from "../../components/Tag"
import { CreateTable } from "./components/CreateTable"
import { Link } from "@tanstack/react-router"
import { CalendarIcon, ChevronRightIcon } from "@chakra-ui/icons"
import { useParams } from "@tanstack/react-router"

// Data
import { getProjectById } from "../../services/apiServices"

interface ProjectProps {
  id: number
  projectName: string
  description: string
  languages: string
  projectStatus: string
  productOwner?: string
  projectType?: string
  participants?: [
    {
      id: number
      name: string
      role: string
      profileLink: string
      status: string
      assesed: string
    },
  ]
  technologies?: string[]
  dates: {
    startDate: string
    endDate: string
    deadline: string
  }
  openPositions?: [
    {
      position: string
      amount: number
      skills?: string[]
    },
  ]
}

export default function ProjectPage() {
  /*
  When you click on a project, you will be redirected to the ProjectPage
  /projects/$projectId
  */

  // Go to the top of the page
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const params = useParams({ from: "/projects/$projectId" })
  const projectId: number = Number(params.projectId)

  // Get data
  const [project, setProject] = useState<ProjectProps>({
    id: 0,
    projectName: "",
    description: "",
    languages: "",
    projectStatus: "",
    productOwner: "",
    participants: [
      {
        id: 0,
        name: "",
        role: "",
        profileLink: "",
        status: "",
        assesed: "",
      },
    ],
    technologies: [],
    dates: {
      startDate: "",
      endDate: "",
      deadline: "",
    },
    openPositions: [
      {
        position: "",
        amount: 0,
        skills: [],
      },
    ],
  })

  useEffect(() => {
    const getProject = async () => {
      const data = await getProjectById(projectId)
      setProject(data)
    }

    getProject()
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

          <Tag text={project.projectStatus || ""} gategory={"projectStatus"} />
        </Flex>

        {/* product owner, project manager, dates */}
        <Flex align={"center"} w={"100%"} wrap={"wrap"} p={"20px"} pt={0}>
          <Flex shrink={0}>
            <Text color={"firma.shade"} pr={2}>
              Product Owner:{" "}
            </Text>
            <Text pr={4}>{project.productOwner}</Text>
          </Flex>
          <Flex shrink={0}>
            <Text color={"firma.shade"} pr={2}>
              Project manager:
            </Text>
            {/* // TODO: if no project manager, show "No project manager" */}

            {project.participants?.map((participant) => {
              if (participant.role === "Project Manager") {
                return (
                  <Text key={participant.id} pr={4}>
                    {participant.name}
                  </Text>
                )
              }
            })}
          </Flex>

          <Spacer />

          <Flex align={"center"} wrap={"wrap"} py={1}>
            <CalendarIcon color={"firma.shade"} />
            <Text color={"firma.shade"} px={2}>
              Start:
            </Text>
            <Text pr={4}>{project.dates?.startDate ?? "No start date"}</Text>

            <CalendarIcon color={"firma.shade"} />
            <Text color={"firma.shade"} px={2}>
              End:
            </Text>
            <Text pr={4}>{project.dates?.endDate ?? "No end date"}</Text>

            <Flex shrink={0} align={"center"}>
              <CalendarIcon color={"#EA3C3C"} />
              <Text color={"#EA3C3C"} px={2}>
                Deadline: {project.dates?.deadline ?? "No deadline"}
              </Text>
            </Flex>
          </Flex>
        </Flex>

        <Divider />

        {/* From description to project status  */}
        <Flex direction={"column"} w={"full"} p={"20px"}>
          <Text color={"firma.shade"} py={"5px"}>
            DESCRIPTION
          </Text>
          <Text fontSize={"20px"} fontWeight={500}>
            {project.description}
          </Text>

          <Text color={"firma.shade"} pt={"10px"} py={"5px"} mt={"20px"}>
            LANGUAGES
          </Text>
          <Text fontSize={"20px"} fontWeight={500}>
            {project.languages}
          </Text>

          <Text color={"firma.shade"} pt={"10px"} py={"5px"} mt={"20px"}>
            TECHNOLOGIES
          </Text>
          <Flex wrap={"wrap"} left={"-10px"} position={"relative"}>
            {project.technologies?.map((technology) => (
              <Tag key={technology} text={technology} />
            ))}
          </Flex>

          <Text color={"firma.shade"} pt={"10px"} py={"5px"} mt={"20px"}>
            PROJECT TYPE
          </Text>
          <Flex wrap={"wrap"} left={"-10px"} position={"relative"}>
            <Tag text={project.projectType ?? ""} />
          </Flex>

          <Divider pt={"30px"} />

          {/* Tables */}
          <CreateTable data={project.participants} topic={"PROJECT MEMBERS"} />
          <CreateTable data={project.openPositions} topic={"OPEN POSITIONS"} />
        </Flex>
      </Flex>
    </PageContainer>
  )
}
