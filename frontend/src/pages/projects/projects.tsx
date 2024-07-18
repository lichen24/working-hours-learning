import { useEffect, useState } from "react"
import { Heading, Flex, Text } from "@chakra-ui/react"
import { Link } from "@tanstack/react-router"
import { PageContainer } from "../../components/page-container.tsx"
import { HeroImage } from "../../components/hero-image.tsx"
import { SearchAndFilterElement } from "./components/search-and-filter-element.tsx"
import { ProjectContainer } from "./components/project-container.tsx"
import { searchAlgorithm3000 } from "./components/search-algorithm-3000.tsx"
import { Project } from "../../types/project.ts"
import { Route } from "../../routes/_auth/projects/index.tsx"

import projectsPageHero from "../../assets/projects-page-hero.png"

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
        <Heading lineHeight={"84px"}>Find Projects</Heading>
        <Flex justifyContent={"space-between"} mb={"10px"}>
          <Text color={"firma.shade"}>
            You can find all of theFIRMA projects here.
          </Text>
          {/* projectsThoseAreShown / projects */}
          {(sortingValues.length || nameSearchValue) && (
            <Text color={"firma.shade"}>
              {projectsShown.length} of {projects.length} Projects Shown
            </Text>
          )}
        </Flex>
        {projectsShown.map((project) => {
          return (
            <Link
              key={project.id}
              to={"/projects/$projectId"}
              params={{ projectId: project.id }}
            >
              <ProjectContainer project={project} memberName={memberName} />
            </Link>
          )
        })}
      </Flex>
    </PageContainer>
  )
}
