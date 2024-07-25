import { Flex, Heading, Icon, Switch, Text } from "@chakra-ui/react"
import { Link } from "@tanstack/react-router"
import { useEffect, useState } from "react"
import { BsCalendar } from "react-icons/bs"
import projectsPageHero from "../../assets/projects-page-hero.png"
import { HeroImage } from "../../components/hero-image.tsx"
import { PageContainer } from "../../components/page-container.tsx"
import { Route } from "../../routes/_auth/projects/index.tsx"
import { Project } from "../../types/project.ts"
import { ProjectContainer } from "./components/project-container.tsx"
import { searchAlgorithm3000 } from "./components/search-algorithm-3000.tsx"
import { SearchAndFilterElement } from "./components/search-and-filter-element.tsx"

export const Projects = () => {
  const projects = Route.useLoaderData()

  const [sortingValues, setSortingValues] = useState<string[]>([])
  const [nameSearchValue, setNameSearchValue] = useState<string>("")
  const [memberName, setMemberName] = useState<string>("")
  // Only these one are matching to the filtering values
  const [projectsShown, setProjectShown] = useState<Project[]>([])

  // Filter the projects
  useEffect(() => {
    const projectsToShow = searchAlgorithm3000(
      nameSearchValue,
      projects,
      sortingValues,
      setMemberName
    )
    setProjectShown(projectsToShow)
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
        <Flex justifyContent="space-between" alignItems="flex-start" mb={"4px"}>
          <Flex direction="column">
            <Heading lineHeight="84px">Find Projects</Heading>

            {/* projectsThoseAreShown / projects */}
            {sortingValues.length || nameSearchValue ? (
              <Text color={"firma.shade"} align="center">
                {projectsShown.length} of {projects.length} projects shown
              </Text>
            ) : (
              <Text color="firma.shade" align="center">
                You can find all of theFIRMA projects here.
              </Text>
            )}
          </Flex>

          <Flex direction="column" alignItems="flex-end" mt={"10px"}>
            <Flex
              alignItems="center"
              justifyContent="flex-end"
              width="100%"
              mb={"2px"}
            >
              <Text mr={"10px"} fontWeight={500} fontSize={"20px"}>
                Available for a new project:
              </Text>

              <Switch size="lg" />
            </Flex>

            <Flex
              align="center"
              mt={"5px"}
              justifyContent="flex-end"
              width="100%"
            >
              <Icon as={BsCalendar} color="red.500" mr={"4px"} />

              {/* TODO once data is in backend */}
              <Text color="red.500">Application Deadline: TODO</Text>
            </Flex>
          </Flex>
        </Flex>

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
