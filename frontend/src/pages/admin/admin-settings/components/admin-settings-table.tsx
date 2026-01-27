import { roleAPI } from "@/services/API/role.ts"
import { skillAPI } from "@/services/API/skill.ts"
import { userAPI } from "@/services/API/user.ts"
import type { PaginationFilter } from "@/types/pagination/response.ts"
import type { PaginatedSkills, Skill } from "@/types/skill/response.ts"
import {
  keepPreviousData,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query"
import { useNavigate, useSearch } from "@tanstack/react-router"
import { useCallback, useMemo, useState } from "react"
import { AdminTable } from "../../components/admin-table"
import { AdminTableContent } from "./admin-table-content"
import { AdminTableControls } from "./admin-table-controls"

export enum Tabs {
  USER_MANAGEMENT = "User Management",
  ROLES = "Roles",
  SKILLS = "Skills",
}

const userQuery = (
  activeTab: Tabs,
  page: number,
  take: number,
  filters: PaginationFilter
) => ({
  queryKey: ["users", page, take, filters],
  queryFn: () => userAPI.getAll({ page, take, ...filters }),
  placeholderData: keepPreviousData,
  enabled: activeTab === Tabs.USER_MANAGEMENT,
})

const roleQuery = (
  activeTab: Tabs,
  page: number,
  take: number,
  filters: PaginationFilter
) => ({
  queryKey: ["roles", page, take, filters],
  queryFn: () => roleAPI.getAll({ page, take, ...filters }),
  placeholderData: keepPreviousData,
  enabled: activeTab === Tabs.ROLES,
})

const skillQuery = (
  activeTab: Tabs,
  page: number,
  take: number,
  filters: PaginationFilter
) => ({
  queryKey: ["skills", page, take, filters],
  queryFn: () => skillAPI.getAll({ page, take, ...filters }),
  placeholderData: keepPreviousData,
  enabled: activeTab === Tabs.SKILLS,
})

export const AdminSettingsTable = () => {
  const navigate = useNavigate()
  const search = useSearch({ from: "/admin/settings" })
  const { page = 1, take = 10, tab, name, sortBy, orderBy } = search

  const activeTab = (tab as Tabs) ?? Tabs.USER_MANAGEMENT

  const filter = useMemo(
    () => ({
      ...(name && { name }),
      ...(sortBy && { sortBy }),
      ...(orderBy && { orderBy }),
    }),
    [name, sortBy, orderBy]
  )

  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc")

  const queryClient = useQueryClient()

  const { data: userResponse } = useQuery(
    userQuery(activeTab, Number(page), take, filter)
  )
  const { data: roleResponse } = useQuery(
    roleQuery(activeTab, Number(page), take, filter)
  )
  const { data: skillResponse } = useQuery(
    skillQuery(activeTab, Number(page), take, filter)
  )

  const response =
    activeTab === Tabs.USER_MANAGEMENT
      ? userResponse
      : activeTab === Tabs.ROLES
        ? roleResponse
        : skillResponse

  const data = response?.data ?? []
  const count = response?.count ?? 0

  const handleSort = (header: string) => {
    let newSortBy: string
    if (header === "Name") newSortBy = "name"
    else return

    const newSortDir = sortDir === "asc" ? "desc" : "asc"
    setSortDir(newSortDir)
    navigate({
      to: ".",
      search: { ...search, sortBy: newSortBy, orderBy: newSortDir, page: 1 },
    })
  }

  const handleTabChange = useCallback(
    (newTab: Tabs) => {
      navigate({ to: ".", search: { ...search, tab: newTab, page: 1 } })
    },
    [navigate, search]
  )

  const handleSearch = useCallback(
    (searchName: string | undefined) => {
      navigate({ to: ".", search: { ...search, name: searchName, page: 1 } })
    },
    [navigate, search]
  )

  const headers =
    activeTab === Tabs.USER_MANAGEMENT
      ? [
          { title: "No" },
          { title: "Name" },
          { title: "User Group", icon: true },
          { title: "Action" },
        ]
      : activeTab === Tabs.ROLES
        ? [
            { title: "No" },
            { title: "Name", icon: true },
            { title: "Role Type" },
            { title: "Action" },
          ]
        : [
            { title: "No" },
            { title: "Name" },
            { title: "Skill Type", icon: true },
            { title: "Action" },
          ]

  const onSkillDeleteSuccess = (deletedId: string) => {
    queryClient.setQueryData(
      ["skills", Number(page), take, filter],
      (oldData: PaginatedSkills) => {
        if (!oldData) return oldData
        return {
          ...oldData,
          data: oldData.data.filter((skill: Skill) => skill.id !== deletedId),
        }
      }
    )
  }

  const onSkillUpdateSuccess = (updatedSkill: Skill) => {
    queryClient.setQueryData(
      ["skills", Number(page), take, filter],
      (oldData: PaginatedSkills) => {
        if (!oldData) return oldData
        return {
          ...oldData,
          data: oldData.data.map((skill) =>
            skill.id === updatedSkill.id ? updatedSkill : skill
          ),
        }
      }
    )
  }

  return (
    <AdminTable
      headers={headers}
      contents={
        <AdminTableContent
          activeTab={activeTab}
          data={data}
          onDeleteSuccess={onSkillDeleteSuccess}
          onUpdateSuccess={onSkillUpdateSuccess}
        />
      }
      controls={
        <AdminTableControls
          dataType={activeTab}
          setDataType={handleTabChange}
          searchValue={name}
          onSearch={handleSearch}
        />
      }
      pagination={{ take, count, page: Number(page) }}
      onSort={handleSort}
    />
  )
}
