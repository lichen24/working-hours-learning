import { useEffect, useState } from "react"
import PageContainer from "../../components/PageContainer"
import { HeroImage } from "../../components/HeroImage"
import projectsPageHero from "../../assets/projectsPageHero.png"
import { SearchAndFilterElement } from "./components/SearchAndFilterElement"
import { Heading, Flex, Text } from "@chakra-ui/react"
import { ProjectContainer } from "./components/ProjectContainer.tsx"
import { Link } from "@tanstack/react-router"
import { searchAlgorithm3000 } from "./components/searchAlgorithm3000.tsx"

// ../../services
import { fetchProjects } from "../../services/apiServices"

interface ProjectProps {
  id: number
  projectName: string
  description: string
  languages: string[]
  projectStatus: string
  productOwner?: string
  positions: string
  projectType: string
  roles?: string[]
  participants: [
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
  dates: string[]
  openPositions?: [
    {
      position: string
      amount: number
      skills?: string[]
    },
  ]
}

export default function Projects() {
  // All projects from the DB
  const [projects, setProjects] = useState<ProjectProps[]>([])
  const [sortingValues, setSortingValues] = useState<string[]>([])
  const [nameSearchValue, setNameSearchValue] = useState<string>("")
  const [memberName, setMemberName] = useState<string>("")
  // Only these one are matching to the filtering values
  const [projectsThoseAreShown, setProjectsThoseAreShown] = useState<
    ProjectProps[]
  >([])

  // Fetch all projects
  useEffect(() => {
    const getProjects = async () => {
      const data: useState<ProjectProps> = await fetchProjects()
      setProjects(data)
    }

    getProjects()
  }, [])

  // Filter the projects
  useEffect(() => {
    const projctsToShow: useState<ProjectProps[]> = searchAlgorithm3000(
      nameSearchValue,
      projects,
      sortingValues,
      setMemberName
    )
    setProjectsThoseAreShown(projctsToShow)
  }, [nameSearchValue, projects, sortingValues, setMemberName])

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
        <Heading lineHeight={"84px"}>Find Projects</Heading>
        <Flex justifyContent={"space-between"} mb={"10px"}>
          <Text color={"firma.shade"}>
            You can find all of theFIRMA projects here.
          </Text>

          {/* projectsThoseAreShown / projects */}
          {(sortingValues.length !== 0 || nameSearchValue !== "") && (
            <Text color={"firma.shade"}>
              {projectsThoseAreShown.length} of {projects.length} Projects Shown
            </Text>
          )}
        </Flex>

        {projectsThoseAreShown?.map((project) => (
          <Link
            key={project.id}
            to={`/projects/$projectId`}
            params={{ projectId: String(project.id) }}
          >
            <ProjectContainer data={project} memberName={memberName} />
          </Link>
        ))}
      </Flex>
    </PageContainer>
  )
}
