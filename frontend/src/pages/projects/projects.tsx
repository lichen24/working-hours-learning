import { DynamicPaginator } from "@/components/dynamic-paginator.tsx"
import { languageAPI } from "@/services/API/language.ts"
import { projectAPI } from "@/services/API/project.ts"
import { roleAPI } from "@/services/API/role.ts"
import { skillAPI } from "@/services/API/skill.ts"
import { Language } from "@/types/language/response.ts"
import { PaginationFilter } from "@/types/pagination/response.ts"
import { ProjectStatus, ProjectType } from "@/types/project/enums"
import { Role } from "@/types/role/response"
import { Skill } from "@/types/skill/response"
import { Flex, Heading, Icon, Switch, Text } from "@chakra-ui/react"
import { keepPreviousData, useQuery } from "@tanstack/react-query"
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
import { ProjectContainer } from "./components/project-container.tsx"
import { useUserAvailability } from "@/hooks/user-user-availability.ts"

const projectQuery = (offset: number, filters: PaginationFilter) => ({
  queryKey: ["projects", offset, filters],
  queryFn: () => projectAPI.getAll(offset, 10, filters),
  placeholderData: keepPreviousData,
})

const roleQuery = () => ({
  queryKey: ["roles"],
  queryFn: () => roleAPI.getAll(),
  placeholderData: keepPreviousData,
})

const skillQuery = () => ({
  queryKey: ["skills"],
  queryFn: () => skillAPI.getAll(),
  placeholderData: keepPreviousData,
})

const languageQuery = () => ({
  queryKey: ["languages"],
  queryFn: () => languageAPI.getAll(),
  placeholderData: keepPreviousData,
})

export const Projects = () => {
  const [offset, setOffset] = useState<number>(0)
  const [sortingValues, setSortingValues] = useState<string[]>([])
  const [nameSearchValue, setNameSearchValue] = useState<string>("")
  // Only these one are matching to the filtering values
  const [projectFilter, setProjectFilter] = useState<PaginationFilter>({})
  const projectStatuses = Object.values(ProjectStatus)
  const projectTypes = Object.values(ProjectType)
  const openPositionsLabel = "Open Positions"

  const { data: projectResponse } = useQuery(
    projectQuery(offset, projectFilter)
  )
  const { data: roleResponse } = useQuery(roleQuery())
  const { data: skillResponse } = useQuery(skillQuery())
  const { data: languages } = useQuery(languageQuery())
  const { available, toggleAvailability } = useUserAvailability()

  // Update data on search bar value change
  useEffect(() => {
    setProjectFilter((prev) => {
      const updated = { ...prev }
      if (nameSearchValue === "") {
        delete updated.name
      } else {
        updated.name = nameSearchValue
      }
      return updated
    })
  }, [nameSearchValue])

  // Update filter based on sortingValues
  useEffect(() => {
    if (sortingValues.length > 0) {
      const normalizedSortingValues = new Set(
        sortingValues.map((v) => v.toLowerCase())
      )

      // Sorting values are not stored by type, so they have to be found
      // Set.has is much faster than Array.includes, so it reduces computational time
      const statuses = projectStatuses.filter((status) =>
        normalizedSortingValues.has(status.toLowerCase())
      )

      const openPositions = normalizedSortingValues.has(
        openPositionsLabel.toLowerCase()
      )

      const types = projectTypes.filter((type) =>
        normalizedSortingValues.has(type.toLowerCase())
      )

      const roles: Role[] =
        roleResponse?.data.filter((role) =>
          normalizedSortingValues.has(role.name.toLowerCase())
        ) ?? []

      const skills: Skill[] =
        skillResponse?.data.filter((skill) =>
          normalizedSortingValues.has(skill.name.toLowerCase())
        ) ?? []

      const language: Language[] =
        languages?.filter((language) =>
          normalizedSortingValues.has(language.name.toLowerCase())
        ) ?? []

      setProjectFilter((prev) => ({
        ...prev,
        status: statuses.length > 0 ? statuses : undefined,
        type: types.length > 0 ? types : undefined,
        role: roles.length > 0 ? roles.map((role) => role.id) : undefined,
        skills:
          skills.length > 0 ? skills.map((skill) => skill.name) : undefined,
        openPositions: openPositions ? true : undefined,
        language:
          language.length > 0 ? language.map((lang) => lang.name) : undefined,
      }))
    } else setProjectFilter({})
  }, [
    languages,
    projectStatuses,
    projectTypes,
    roleResponse?.data,
    skillResponse?.data,
    sortingValues,
  ])

  // Set required elements for the search bar
  const filter: FilterCategories[] = [
    {
      icon: <BsGear />,
      label: "Project Status",
      content: {
        "Project Status": projectStatuses.map(
          (status) => status[0].toUpperCase() + status.slice(1).toLowerCase()
        ),
        Positions: [openPositionsLabel],
      },
    },
    {
      icon: <BsPeople />,
      label: "Project Type",
      content: {
        "Project Type": projectTypes.map(
          (status) => status[0].toUpperCase() + status.slice(1).toLowerCase()
        ),
        Language: languages?.map((language) => language.name) ?? [],
      },
    },
    {
      icon: <BsCode />,
      label: "Roles",
      content: {
        "Roles in open positions":
          roleResponse?.data.map((role) => role.name) ?? [],
      },
    },
    {
      icon: <BsList />,
      label: "Skills",
      content: {
        Skills: skillResponse?.data.map((skill) => skill.name) ?? [],
      },
    },
  ]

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

              <Switch
                size="md"
                variant="green"
                isChecked={available ?? false}
                onChange={toggleAvailability}
              />
            </Flex>
          </Flex>

          <Flex
            align={"center"}
            justify={"space-between"}
            wrap={"wrap"}
            pb={"10px"}
            gap={4}
          >
            <Flex align="center">
              <Icon as={BsCalendar} color="firma.red" mr={"4px"} />

              {/* TODO once data is in backend */}
              <Text color="firma.red">Application Deadline: TODO</Text>
            </Flex>
          </Flex>
        </Flex>

        {projectResponse?.data?.map((project) => (
          <Link
            key={project.id}
            to={"/projects/$projectId"}
            params={{ projectId: project.id }}
          >
            <ProjectContainer project={project} />
          </Link>
        ))}
        <DynamicPaginator
          offset={offset}
          take={10}
          count={projectResponse?.count ?? 0}
          setOffset={setOffset}
        />
      </Flex>
    </PageContainer>
  )
}
