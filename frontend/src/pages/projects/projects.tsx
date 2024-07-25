import { useEffect, useState } from "react"
import { Heading, Flex, Text, Switch, Icon } from "@chakra-ui/react"
import { Link } from "@tanstack/react-router"
import { PageContainer } from "../../components/page-container.tsx"
import { HeroImage } from "../../components/hero-image.tsx"
import { SearchAndFilterElement } from "./components/search-and-filter-element.tsx"
import { ProjectContainer } from "./components/project-container.tsx"
import { searchAlgorithm3000 } from "./components/search-algorithm-3000.tsx"
import { Project } from "../../types/project.ts"
import { Route } from "../../routes/_auth/projects/index.tsx"
import { BsCalendar } from "react-icons/bs"
import projectsPageHero from "../../assets/projects-page-hero.png"

export const Projects = () => {
  const projects = Route.useLoaderData()

  const [sortingValues, setSortingValues] = useState<string[]>([])
  const [nameSearchValue, setNameSearchValue] = useState<string>("")
  const [memberName, setMemberName] = useState<string>("")
  // Only these one are matching to the filtering values
  const [projectsShown, setProjectShown] = useState<Project[]>([])
  const [isAvailable, setIsAvailable] = useState<boolean>(false)

  // Filter the projects
  useEffect(() => {
    const projectsToShow = searchAlgorithm3000(
      nameSearchValue,
      projects,
      sortingValues,
      setMemberName
    ).filter((project) => {
      if (isAvailable) {
        return project.status === "COMPLETED"
      }
      return true
    })
    setProjectShown(projectsToShow)
  }, [nameSearchValue, projects, sortingValues, setMemberName, isAvailable])

  // TODO: Add connection to Application Deadline backend when it is ready to fetch the data
  // Toggle project availability
  const toggleAvailability = () => {
    setIsAvailable(!isAvailable)
  }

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
        <Flex justifyContent="space-between" alignItems="flex-start" mb={"4px"}>
          <Flex direction="column">
            <Heading lineHeight="84px">Find Projects</Heading>
            <Text color="firma.shade">
              You can find all of theFIRMA projects here.
            </Text>
          </Flex>

          <Flex direction="column" alignItems="flex-end" mt={"10px"}>
            <Flex
              alignItems="center"
              justifyContent="flex-end"
              width="100%"
              mb={"2px"}
            >
              <Text mr={"10px"} fontWeight={700} fontSize={"23px"}>
                Project Availability:
              </Text>
              <Switch
                size="lg"
                colorScheme="green"
                isChecked={isAvailable}
                onChange={toggleAvailability}
              />
            </Flex>
            <Flex
              alignItems="center"
              mt={"5px"}
              justifyContent="flex-end"
              width="100%"
            >
              <Icon as={BsCalendar} color="red.500" mr={"2px"} />
              <Text color="red.500" fontWeight={700}>
                Application Deadline: 26-07-2024
              </Text>
            </Flex>
          </Flex>
        </Flex>

        {/* projectsThoseAreShown / projects */}
        {(sortingValues.length || nameSearchValue) && (
          <Text color={"firma.shade"}>
            {projectsShown.length} of {projects.length} Projects Shown
          </Text>
        )}

        {projectsShown.map((project) => (
          <Link
            key={project.id}
            to={"/projects/$projectId"}
            params={{ projectId: project.id }}
          >
            <ProjectContainer project={project} memberName={memberName} />
          </Link>
        ))}
      </Flex>
    </PageContainer>
  )
}
