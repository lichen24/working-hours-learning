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
import { useEffect, useState } from "react"
import { AdminTable } from "../../components/admin-table"
import { AdminTableContent } from "./admin-table-content"
import { AdminTableControls } from "./admin-table-controls"

export enum Tabs {
  USER_MANAGEMENT = "User Management",
  ROLES = "Roles",
  SKILLS = "Skills",
}

interface Props {
  setActiveTab: (tab: Tabs) => void
  activeTab: Tabs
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

export const AdminSettingsTable = ({ setActiveTab, activeTab }: Props) => {
  const navigate = useNavigate()
  const search = useSearch({ strict: false })
  const { page = 1, take = 10 } = search

  const [filter, setFilter] = useState<PaginationFilter>({})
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
    let sortBy: string

    if (header === "Name") sortBy = "name"
    const newSortDir = sortDir === "asc" ? "desc" : "asc"
    setSortDir(newSortDir)
    setFilter((prev) => ({
      ...prev,
      sortBy,
      orderBy: newSortDir,
    }))
    navigate({ to: "/admin/settings", search: { page: 1 } })
  }

  // Reset to page 1 on tab/filter change
  useEffect(() => {
    navigate({ to: "/admin/settings", search: { ...search, page: 1 } })
  }, [activeTab, filter])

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
          setDataType={setActiveTab}
          setFilter={setFilter}
        />
      }
      pagination={{ take, count, page: Number(page) }}
      onSort={handleSort}
    />
  )
}
