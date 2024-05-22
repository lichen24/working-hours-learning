import { useEffect, useState } from "react"
import PageContainer from "../../components/PageContainer"
import { HeroImage } from "../../components/HeroImage"
import projectsPageHero from "../../assets/projectsPageHero.png"
import { SearchAndFilterElement } from "./components/SearchAndFilterElement"
import { Heading, Flex, Text } from "@chakra-ui/react"
import { ProjectContainer } from "./components/ProjectContainer.tsx"
import { Link } from "@tanstack/react-router"

// ../../services
import { fetchProjects } from "../../services/apiServices"

interface ProjectType {
  id: number
  projectName: string
  description: string
  languages: string
  projectStatus: string
  productOwner?: string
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

export default function Projects() {
  // Get data
  const [projects, setProjects] = useState<ProjectType[]>([])
  useEffect(() => {
    const getProjects = async () => {
      const data = await fetchProjects()
      setProjects(data)
    }

    getProjects()
  }, [])

  const [sortingValues, setSortingValues] = useState<string[]>([])
  const [nameSearchValue, setNameSearchValue] = useState<string>("")
  const [projectsThoseAreShown, setProjectsThoseAreShown] = useState<
    ProjectType[]
  >([])

  // This will filter  the projects
  useEffect(() => {
    let projectsToShow = projects

    // Filter by name
    if (nameSearchValue) {
      projectsToShow = projectsToShow.filter((project) =>
        project.projectName
          .toLowerCase()
          .includes(nameSearchValue.toLowerCase())
      )
    }

    // Filter by sorting values
    if (sortingValues.length > 0) {
      projectsToShow = projectsToShow.filter((project) => {
        let isProjectToShow = false
        sortingValues.forEach((value) => {
          console.log("Porject: ", project)
          console.log("Value: ", value)
          console.log("project langauge: ", project.languages)

          if (
            project.projectStatus === value ||
            project.technologies?.includes(value) ||
            project.languages[0] === value ||
            project.positions === value ||
            project.projectType === value ||
            // TODO: From open positions ???
            project.roles?.includes(value)
          ) {
            isProjectToShow = true
          }
        })
        return isProjectToShow
      })
    }

    setProjectsThoseAreShown(projectsToShow)
  }, [projects, sortingValues, nameSearchValue])
  return (
    <PageContainer>
      <HeroImage img={projectsPageHero} />

      <SearchAndFilterElement
        sortingValues={sortingValues}
        setSortingValues={setSortingValues}
        setNameSearchValue={setNameSearchValue}
      />

      <Flex
        direction={"column"}
        textAlign={"left"}
        w={"80%"}
        maxW="80%"
        position={"relative"}
        top={"-180px"} // 'SearchAndFilterElement' is moved on top of the hero image - this has to follow :)
      >
        <Heading lineHeight={"84px"}>Find More Projects</Heading>
        <Text color={"firma.shade"} mb={"10px"}>
          Lorem Ipsum has been the industry's standard dummy text
        </Text>

        {projectsThoseAreShown.map((project) => (
          <Link
            key={project.id}
            to={`/projects/$projectId`}
            params={{ projectId: project.id }}
          >
            <ProjectContainer data={project} />
          </Link>
        ))}
      </Flex>
    </PageContainer>
  )
}
