import { useState, useEffect, useMemo } from "react"
import { userServices } from "@/services/API/user"
import { applicationServices } from "@/services/API/application"
import { courseServices } from "@/services/API/course"
import { Profile, ExtendedApplicant } from "@/types/profile"
import { filterApplicants } from "@/utils/applicants-utils"

export const useResources = () => {
  const [profiles, setProfiles] = useState<Profile[]>([])
  const [applications, setApplications] = useState<any[]>([])
  const [courses, setCourses] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [viewMode, setViewMode] = useState<"course" | "year">("course")
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedFilters, setSelectedFilters] = useState<string[]>([])

  useEffect(() => {
    const fetchData = async () => {
      try {
        const profilesData = await userServices.getProfiles()
        setProfiles(profilesData)
        const appsData = await applicationServices.getApplications()
        setApplications(appsData)
        const coursesData = await courseServices.getAllCourses()
        setCourses(coursesData)
      } catch (error) {
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const mergedApplicants = useMemo(() => {
    return profiles.map((profile) => {
      const apps = applications
        .filter((app) => app.applicant.id === profile.id)
        .sort((a, b) => a.priority - b.priority)
      return {
        ...profile,
        course:
          profile.coursesOnStudent && profile.coursesOnStudent.length > 0
            ? profile.coursesOnStudent[0].course.name
            : undefined,
        primary: apps.find((app) => app.priority === 1)?.project?.name || "-",
        secondary: apps.find((app) => app.priority === 2)?.project?.name || "-",
        tertiary: apps.find((app) => app.priority === 3)?.project?.name || "-",
        project1: apps[0]?.project?.name || "-",
        project2: apps[1]?.project?.name || "-",
        project3: apps[2]?.project?.name || "-",
        appliedAt: apps[0] ? new Date(apps[0].appliedAt) : undefined,
      } as ExtendedApplicant
    })
  }, [profiles, applications])

  const filteredApplicants = useMemo(() => {
    return filterApplicants(
      mergedApplicants,
      searchTerm,
      selectedFilters,
      viewMode
    )
  }, [mergedApplicants, searchTerm, selectedFilters, viewMode])

  const groupedApplicants = useMemo(() => {
    if (viewMode === "course") {
      const groups = courses
        .map((course) => {
          const items = filteredApplicants.filter(
            (applicant) => applicant.course === course.name
          )
          return {
            title: `${course.name} (Total ${items.length} Applicants)`,
            items,
          }
        })
        .filter((group) => group.items.length > 0)
      const noCourse = filteredApplicants.filter(
        (applicant) => !applicant.course
      )
      if (noCourse.length > 0) {
        groups.push({
          title: `Not on a course (Total ${noCourse.length} Applicants)`,
          items: noCourse,
        })
      }
      return groups
    } else {
      const groups = Object.entries(
        filteredApplicants.reduce<Record<string, ExtendedApplicant[]>>(
          (acc, applicant) => {
            const key = applicant.appliedAt
              ? String(applicant.appliedAt.getFullYear())
              : "No Year"
            if (!acc[key]) acc[key] = []
            acc[key].push(applicant)
            return acc
          },
          {}
        )
      )
        .map(([year, items]) => ({
          title: `Year ${year} (Total ${items.length} Applicants)`,
          items,
        }))
        .filter((group) => group.items.length > 0)
      return groups
    }
  }, [filteredApplicants, courses, viewMode])

  const filterOptions = useMemo(() => {
    if (viewMode === "course") {
      return Array.from(
        new Set(
          mergedApplicants.map((p) => (p.course ? p.course : "Not on a course"))
        )
      )
    } else {
      return Array.from(
        new Set(
          mergedApplicants.map((p) =>
            p.appliedAt ? String(p.appliedAt.getFullYear()) : ""
          )
        )
      )
    }
  }, [mergedApplicants, viewMode])

  return {
    loading,
    viewMode,
    setViewMode,
    searchTerm,
    setSearchTerm,
    selectedFilters,
    setSelectedFilters,
    filterOptions,
    groupedApplicants,
  }
}
