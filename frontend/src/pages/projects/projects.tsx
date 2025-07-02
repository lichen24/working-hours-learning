import {
  languages,
  positions,
  projectStatuses,
  projectTypes,
  roles,
  technologies,
} from "@/config/constants.tsx"
import { Project } from "@/types/project/response.ts"
import { Flex, Heading, Icon, Switch, Text } from "@chakra-ui/react"
import { Link } from "@tanstack/react-router"
import { useEffect, useState } from "react"
import { BsCalendar, BsCode, BsGear, BsList, BsPeople } from "react-icons/bs"
import projectsPageHero from "../../assets/projects-page-hero.png"
import { HeroImage } from "../../components/hero-image.tsx"
import { PageContainer } from "../../components/page-container.tsx"
import {
  FilterCategories,
  SearchAndFilterElement,
} from "../../components/search-bar/search-and-filter-element.tsx"
import { Route } from "../../routes/_auth/projects/index.tsx"
import { ProjectContainer } from "./components/project-container.tsx"
import { searchAlgorithm3000 } from "./components/search-algorithm-3000.tsx"

export const Projects = () => {
  const { projects } = Route.useLoaderData()
  const [sortingValues, setSortingValues] = useState<string[]>([])
  const [nameSearchValue, setNameSearchValue] = useState("")
  const [memberName, setMemberName] = useState("")
  // Only these one are matching to the filtering values
  const [projectsShown, setProjectShown] = useState<Project[]>([])

  // Set required elements for the search bar
  const filter: FilterCategories[] = [
    {
      icon: <BsGear />,
      label: "Project Status",
      content: {
        "Project Status": projectStatuses,
        positions: positions,
      },
    },
    {
      icon: <BsPeople />,
      label: "Project Type",
      content: {
        "Project Type": projectTypes,
        Language: languages,
      },
    },
    {
      icon: <BsCode />,
      label: "Roles",
      content: { "Roles in open positions": roles },
    },
    {
      icon: <BsList />,
      label: "Technologies",
      content: {
        Technologies: technologies,
      },
    },
  ]

  // Filter the projects
  useEffect(() => {
    const projectsToShow = searchAlgorithm3000(
      projects,
      sortingValues,
      nameSearchValue,
      setMemberName
    )
    setProjectShown(projectsToShow)
  }, [nameSearchValue, projects, sortingValues, setMemberName])

  return (
    <PageContainer>
      <HeroImage img={projectsPageHero} />

      <SearchAndFilterElement
        heading={"Projects"}
        sortingValues={sortingValues}
        setSortingValues={setSortingValues}
        setNameSearchValue={setNameSearchValue}
        filter={filter}
      />

      <Flex
        direction={"column"}
        textAlign={"left"}
        w={"80%"}
        maxW="80%"
        position={"relative"}
        top={"-180px"} // 'SearchAndFilterElement' is moved on top of the hero image - this has to follow :)
      >
        <Flex direction={"column"}>
          <Flex align={"baseline"} justify={"space-between"} wrap={"wrap"}>
            <Heading pr={"20px"}>Find Projects</Heading>

            <Flex alignItems="center" h={"84px"} gap={2}>
              <Text fontWeight={500} fontSize={"18px"}>
                Available for a new project:
              </Text>

              <Switch size="md" variant="green"/>
            </Flex>
          </Flex>

          <Flex
            align={"center"}
            justify={"space-between"}
            wrap={"wrap"}
            pb={"10px"}
            gap={4}
          >
            {/* projectsThoseAreShown / projects */}
            {sortingValues.length || nameSearchValue ? (
              <Text color={"firma.shade"}>
                {projectsShown.length} of {projects.length} projects shown
              </Text>
            ) : (
              <Text color="firma.shade">
                You can find all of theFIRMA projects here.
              </Text>
            )}

            <Flex align="center">
              <Icon as={BsCalendar} color="firma.red" mr={"4px"} />

              {/* TODO once data is in backend */}
              <Text color="firma.red">Application Deadline: TODO</Text>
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
