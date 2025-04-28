import React, { useState, useEffect, useMemo } from "react"
import { Box, Center, Spinner } from "@chakra-ui/react"
import { ResourcesControls } from "./resources-controls"
import { ResourcesTable } from "./resources-table"
import { getStudents } from "@/services/API/admin"
import { applicationServices } from "@/services/API/application"
import { notesServices } from "@/services/API/notes"
import { Student } from "@/types/admin"
import { ExtendedApplicant } from "@/types/profile"
import { filterApplicants } from "@/utils/applicants-utils"

export const ResourcesTableContent = () => {
  const [students, setStudents] = useState<Student[]>([])
  const [applications, setApplications] = useState<any[]>([])
  const [notesMap, setNotesMap] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(true)

  const [viewMode, setViewMode] = useState<"course" | "year">("course")
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedFilters, setSelectedFilters] = useState<string[]>([])

  useEffect(() => {
    ;(async () => {
      try {
        const [stuData, appData] = await Promise.all([
          getStudents("ACTIVE"),
          applicationServices.getApplications(),
        ])
        setStudents(stuData)
        setApplications(appData)
      } catch {
      } finally {
        setLoading(false)
      }
    })()
  }, [])

  useEffect(() => {
    if (!students.length) return
    ;(async () => {
      const map: Record<string, string> = {}
      await Promise.all(
        students.map(async (s) => {
          try {
            const note = await notesServices.getNotesByUser(s.id)
            map[s.id] = note.note
          } catch {
            map[s.id] = ""
          }
        })
      )
      setNotesMap(map)
    })()
  }, [students])

  const mergedApplicants = useMemo<ExtendedApplicant[]>(() => {
    return students.map((student) => {
      const apps = applications
        .filter((a) => a.applicant.id === student.id)
        .sort((a, b) => a.priority - b.priority)

      const courseNames =
        student.user.coursesOnStudent.map((cs) => cs.course.name).join(", ") ||
        undefined

      return {
        id: student.id,
        firstName: student.user.firstName,
        lastName: student.user.lastName,
        course: courseNames,
        appliedAt: apps[0] ? new Date(apps[0].appliedAt) : undefined,
        primary: apps.find((a) => a.priority === 1)?.project?.name || "-",
        secondary: apps.find((a) => a.priority === 2)?.project?.name || "-",
        tertiary: apps.find((a) => a.priority === 3)?.project?.name || "-",
        project1: apps[0]?.project?.name || "-",
        project2: apps[1]?.project?.name || "-",
        project3: apps[2]?.project?.name || "-",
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
          return { title: `Year ${opt} (Total ${items.length})`, items }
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
