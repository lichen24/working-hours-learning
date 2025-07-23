import { useEffect, useState } from "react"
import { keepPreviousData, useQuery, useQueryClient } from "@tanstack/react-query"
import { AdminTable } from "../../components/admin-table"
import { AdminTableContent } from "./admin-table-content"
import { AdminTableControls } from "./admin-table-controls"
import { PaginationFilter } from "@/types/pagination/response.ts"
import { userAPI } from "@/services/API/user.ts"
import { roleAPI } from "@/services/API/role.ts"
import { skillAPI } from "@/services/API/skill.ts"
import { Skill, PaginatedSkills } from "@/types/skill/response.ts"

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
  offset: number,
  take: number,
  filters: PaginationFilter
)=> ({
  queryKey: ["users", offset, take, filters],
  queryFn: () => userAPI.getStudentsPaginated(offset, take, filters),
  placeholderData: keepPreviousData,
  enabled: activeTab === Tabs.USER_MANAGEMENT
})

const roleQuery = (
  activeTab: Tabs,
  offset: number,
  take: number,
  filters: PaginationFilter
)=> ({
  queryKey: ["roles", offset, take, filters],
  queryFn: () => roleAPI.getPaginated(offset, take, filters),
  placeholderData: keepPreviousData,
  enabled: activeTab === Tabs.ROLES
})

const skillQuery = (
  activeTab: Tabs,
  offset: number,
  take: number,
  filters: PaginationFilter
)=> ({
  queryKey: ["skills", offset, take, filters],
  queryFn: () => skillAPI.getPaginated(offset, take, filters),
  placeholderData: keepPreviousData,
  enabled: activeTab === Tabs.SKILLS
})

export const AdminSettingsTable = ({ setActiveTab, activeTab }: Props) => {
  const [offset, setOffset] = useState<number>(0)
  const [take, setTake] = useState<number>(10)
  const [filter, setFilter] = useState<PaginationFilter>({})
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc")

  const queryClient = useQueryClient()

  const { data: userResponse } = useQuery(userQuery(activeTab, offset, take, filter))
  const { data: roleResponse } = useQuery(roleQuery(activeTab, offset, take, filter))
  const { data: skillResponse } = useQuery(skillQuery(activeTab, offset, take, filter))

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
    setOffset(0)
  }

  // Change offset to 0 on tab/filter/take change
  useEffect(() => {
    setOffset(0)
  }, [activeTab, filter, take])

  const headers =
    activeTab === Tabs.USER_MANAGEMENT
      ? [
          { title: "No" },
          { title: "Name", icon: true },
          { title: "User Group" },
          { title: "Action" },
        ]
      : activeTab === Tabs.ROLES
        ? [
            { title: "No" },
            { title: "Name", icon: true },
            { title: "Skills" },
            { title: "Action" },
          ]
        : [
            { title: "No" },
            { title: "Name", icon: true },
            { title: "Skill Type" },
            { title: "Action" },
          ]

  const onSkillDeleteSuccess = (deletedId: string) => {
    queryClient.setQueryData(
      ["skills", offset, take, filter],
      (oldData: PaginatedSkills) => {
        if (!oldData) return oldData
        return {
          ...oldData,
          data: oldData.data.filter((skill: Skill) => skill.id !== deletedId),
          count: oldData.count - 1,
        }
      }
    )
  }

  const onSkillUpdateSuccess = (updatedSkill: Skill) => {
    queryClient.setQueryData(
      ["skills", offset, take, filter],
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
          setTake={setTake}
          setFilter={setFilter}
        />
      }
      pagination={{ offset, take, count, setOffset }}
      onSort={handleSort}
    />
  )
}
