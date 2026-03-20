import { DynamicPaginator } from "@/components/dynamic-paginator.tsx"
import { languageAPI } from "@/services/API/language.ts"
import { projectAPI } from "@/services/API/project.ts"
import { roleAPI } from "@/services/API/role.ts"
import { skillAPI } from "@/services/API/skill.ts"
import type { PaginationFilter } from "@/types/pagination/response.ts"
import { ProjectStatus, ProjectType } from "@/types/project/enums"
import type { projectSearchSchema } from "@/utils/pagination-search-validator"
import { Flex, Heading, Icon, Text } from "@chakra-ui/react"
import { keepPreviousData, useQuery } from "@tanstack/react-query"
import { Link, useNavigate, useSearch } from "@tanstack/react-router"
import dayjs from "dayjs"
import { useCallback, useMemo } from "react"
import { BsCalendar, BsCode, BsGear, BsList, BsPeople } from "react-icons/bs"
import type { z } from "zod"
import projectsPageHero from "../../assets/projects-page-hero.png"
import { HeroImage } from "../../components/hero-image.tsx"
import { PageContainer } from "../../components/page-container.tsx"
import {
  type FilterCategories,
  SearchAndFilterElement,
} from "../../components/search-bar/search-and-filter-element.tsx"
import { ProjectContainer } from "./components/project-container.tsx"

type ProjectSearchParams = z.infer<typeof projectSearchSchema>

const projectQuery = (
  page: number,
  take: number,
  filters: PaginationFilter
) => ({
  queryKey: ["projects", page, take, filters],
  queryFn: () => projectAPI.getAll({ page, take, ...filters }),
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

const PROJECT_STATUSES = Object.values(ProjectStatus)
const PROJECT_TYPES = Object.values(ProjectType)
const OPEN_POSITIONS_LABEL = "Open Positions"

const formatEnumValue = (value: string) =>
  value.charAt(0).toUpperCase() + value.slice(1).toLowerCase()

export const Projects = () => {
  const search = useSearch({ strict: false })
  const navigate = useNavigate()
  const {
    page = 1,
    name,
    status,
    type,
    role,
    skills,
    language,
    openPositions,
  } = search
  const take = 10

  const currentDate = new Date()

  const { data: roleResponse } = useQuery(roleQuery())
  const { data: skillResponse } = useQuery(skillQuery())
  const { data: languages } = useQuery(languageQuery())

  // Build filter object from URL params
  const projectFilter: PaginationFilter = useMemo(() => {
    const filter: PaginationFilter = {
      ...(name && { name }),
      ...(status?.length && { status }),
      ...(type?.length && { type }),
      ...(role?.length && { role }),
      ...(skills?.length && { skills }),
      ...(language?.length && { language }),
      ...(openPositions && { openPositions }),
    }

    return filter
  }, [name, status, type, role, skills, language, openPositions])

  const { data: projectResponse } = useQuery(
    projectQuery(page, take, projectFilter)
  )

  const firstProjectDeadline = projectResponse?.data?.[0]?.applicationDeadline
  const hasUpcomingDeadline =
    !!firstProjectDeadline &&
    dayjs(firstProjectDeadline).isValid() &&
    dayjs(firstProjectDeadline).isAfter(dayjs(currentDate))

  // Convert URL params back to display format for the filter UI
  const sortingValues = useMemo(() => {
    const values: string[] = []

    if (status) {
      for (const s of status) {
        values.push(formatEnumValue(s))
      }
    }

    if (type) {
      for (const t of type) {
        values.push(formatEnumValue(t))
      }
    }

    if (openPositions) {
      values.push(OPEN_POSITIONS_LABEL)
    }

    if (language) {
      values.push(...language)
    }

    if (role && roleResponse?.data) {
      // Map role IDs back to role names for display
      const roleNames = roleResponse.data
        .filter((r) => role.includes(r.id))
        .map((r) => r.name)
      values.push(...roleNames)
    }

    if (skills) {
      values.push(...skills)
    }

    return values
  }, [status, type, openPositions, language, role, skills, roleResponse?.data])

  // Parse filter selections and update URL params
  const setSortingValues = useCallback(
    (newSortingValues: string[]) => {
      const normalizedValues = new Set(
        newSortingValues.map((v) => v.toLowerCase())
      )

      const newStatuses = PROJECT_STATUSES.filter((s) =>
        normalizedValues.has(s.toLowerCase())
      )

      const newTypes = PROJECT_TYPES.filter((t) =>
        normalizedValues.has(t.toLowerCase())
      )

      const newOpenPositions = normalizedValues.has(
        OPEN_POSITIONS_LABEL.toLowerCase()
      )

      const newRoles =
        roleResponse?.data
          ?.filter((r) => normalizedValues.has(r.name.toLowerCase()))
          .map((r) => r.id) ?? []

      const newSkills =
        skillResponse?.data
          ?.filter((s) => normalizedValues.has(s.name.toLowerCase()))
          .map((s) => s.name) ?? []

      const newLanguages =
        languages
          ?.filter((l) => normalizedValues.has(l.name.toLowerCase()))
          .map((l) => l.name) ?? []

      const newSearch: Partial<ProjectSearchParams> = {
        page: search.page,
        take: search.take,
        name: search.name,
        status: newStatuses.length ? newStatuses : undefined,
        type: newTypes.length ? newTypes : undefined,
        role: newRoles.length ? newRoles : undefined,
        skills: newSkills.length ? newSkills : undefined,
        language: newLanguages.length ? newLanguages : undefined,
        openPositions: newOpenPositions ? true : undefined,
      }

      navigate({
        to: ".",
        search: newSearch,
      })
    },
    [navigate, search, roleResponse?.data, skillResponse?.data, languages]
  )

  const setNameSearchValue = useCallback(
    (newName: string) => {
      navigate({
        to: ".",
        search: {
          ...search,
          name: newName || undefined,
          page: 1, // Reset to first page on new search
        },
      })
    },
    [navigate, search]
  )

  const filter: FilterCategories[] = [
    {
      icon: <BsGear />,
      label: "Project Status",
      content: {
        "Project Status": PROJECT_STATUSES.map(formatEnumValue),
        Positions: [OPEN_POSITIONS_LABEL],
      },
    },
    {
      icon: <BsPeople />,
      label: "Project Type",
      content: {
        "Project Type": PROJECT_TYPES.map(formatEnumValue),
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
        nameSearchValue={name ?? ""}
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
          </Flex>

          <Flex
            align={"center"}
            justify={"space-between"}
            wrap={"wrap"}
            pb={"10px"}
            gap={4}
          >
            {hasUpcomingDeadline ? (
              <Flex align="center">
                <Icon as={BsCalendar} color="firma.red" mr={"4px"} />
                <Text color="firma.red">
                  {`Application Deadline: ${dayjs(firstProjectDeadline).format(
                    "DD-MM-YYYY"
                  )}`}
                </Text>
              </Flex>
            ) : (
              ""
            )}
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
          page={page}
          take={take}
          count={projectResponse?.count ?? 0}
        />
      </Flex>
    </PageContainer>
  )
}
