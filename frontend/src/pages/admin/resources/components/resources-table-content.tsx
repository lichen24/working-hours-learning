import { applicationAPI } from "@/services/API/application"
import { noteAPI } from "@/services/API/note"
import { projectAPI } from "@/services/API/project"
import { userAPI } from "@/services/API/user"
import { Project } from "@/types/project/response"
import { StudentStatus } from "@/types/user/enums"
import { ExtendedApplicant, Student } from "@/types/user/response"
import { filterApplicants } from "@/utils/applicants-utils"
import { Box, Center, Spinner } from "@chakra-ui/react"
import { useEffect, useMemo, useState } from "react"
import { ResourcesControls } from "./resources-controls"
import { ResourcesTable } from "./resources-table"

export const ResourcesTableContent = () => {
  const [students, setStudents] = useState<Student[]>([])
  const [applications, setApplications] = useState<any[]>([])
  const [projects, setProjects] = useState<Project[]>([])
  const [notesMap, setNotesMap] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(true)

  const [viewMode, setViewMode] = useState<"course" | "year">("course")
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedFilters, setSelectedFilters] = useState<string[]>([])

  useEffect(() => {
    ;(async () => {
      try {
        const [activeStudents, inactiveStudents, appData, projects] =
          await Promise.all([
            userAPI.getActiveStudents(StudentStatus.ACTIVE),
            userAPI.getActiveStudents(StudentStatus.INACTIVE),
            applicationAPI.getAll(),
            projectAPI.getAll(),
          ])
        setStudents([...activeStudents, ...inactiveStudents])
        setApplications(appData)
        setProjects(projects)
      } catch {
      } finally {
        setLoading(false)
      }
    })()
  }, [])

  useEffect(() => {
    if (!students.length) return
    ;(async () => {
      try {
        const all = await noteAPI.getAll()
        const map: Record<string, string> = {}
        all.forEach((n: any) => {
          map[n.userTarget] = n.note
        })
        setNotesMap(map)
      } catch {
        setNotesMap({})
      }
    })()
  }, [students])

  const mergedApplicants = useMemo<ExtendedApplicant[]>(() => {
    return students.map((student) => {
      const apps = applications
        .filter((a) => a.applicant.id === student.id)
        .sort((a, b) => a.priority - b.priority)

      const courseNames =
        student.user?.coursesOnStudent.map((cs) => cs.course.name).join(", ") ||
        undefined

      const currentProjects = projects.flatMap((project) =>
        project.projectMembers
          .filter(
            (projectMembers) =>
              projectMembers.userId === student.id &&
              projectMembers.leftAt === null
          )
          .map(() => ({
            name: project.name,
          }))
      )

      return {
        id: student.id,
        firstName: student.user?.firstName,
        lastName: student.user?.lastName,
        course: courseNames,
        appliedAt: apps[0] ? new Date(apps[0].appliedAt) : undefined,
        primary: apps.find((a) => a.priority === 0)?.project?.name || "-",
        secondary: apps.find((a) => a.priority === 1)?.project?.name || "-",
        tertiary: apps.find((a) => a.priority === 2)?.project?.name || "-",
        project1: currentProjects[0]?.name || "-",
        project2: currentProjects[1]?.name || "-",
        project3: currentProjects[2]?.name || "-",
        notes: notesMap[student.id] || "",
      } as ExtendedApplicant
    })
  }, [students, applications, notesMap])

  const filterOptions = useMemo<string[]>(() => {
    if (viewMode === "course") {
      return Array.from(new Set(mergedApplicants.map((a) => a.course ?? "-")))
    }
    return Array.from(
      new Set(
        mergedApplicants.map((a) =>
          a.appliedAt ? String(a.appliedAt.getFullYear()) : "-"
        )
      )
    )
  }, [mergedApplicants, viewMode])

  const filteredApplicants = useMemo(
    () =>
      filterApplicants(mergedApplicants, searchTerm, selectedFilters, viewMode),
    [mergedApplicants, searchTerm, selectedFilters, viewMode]
  )

  const groupedApplicants = useMemo(() => {
    if (viewMode === "course") {
      return filterOptions
        .map((opt) => {
          const items = filteredApplicants.filter(
            (a) => (a.course ?? "-") === opt
          )
          return { title: `${opt} (Total ${items.length})`, items }
        })
        .filter((g) => g.items.length > 0)
    } else {
      return filterOptions
        .map((opt) => {
          const items = filteredApplicants.filter(
            (a) =>
              (a.appliedAt ? String(a.appliedAt.getFullYear()) : "-") === opt
          )
          return {
            title: `Year ${opt} (Total ${items.length})`,
            items,
          }
        })
        .filter((g) => g.items.length > 0)
    }
  }, [filteredApplicants, filterOptions, viewMode])

  if (loading) {
    return (
      <Center h="200px">
        <Spinner size="xl" />
      </Center>
    )
  }

  return (
    <Box>
      <ResourcesControls
        viewMode={viewMode}
        setViewMode={setViewMode}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        filterOptions={filterOptions}
        selectedFilters={selectedFilters}
        setSelectedFilters={setSelectedFilters}
      />
      <ResourcesTable
        groupedApplicants={groupedApplicants}
        viewMode={viewMode}
      />
    </Box>
  )
}
