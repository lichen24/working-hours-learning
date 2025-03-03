import { useEffect, useState, useMemo } from "react"
import { Box, Flex, Spinner, Heading } from "@chakra-ui/react"
import { AdminPanelContainer } from "@/pages/admin/components/adminpanel-container"
import { AdminLayout } from "@/Layouts/admin"
import { userServices } from "@/services/API/user"
import { applicationServices } from "@/services/API/application"
import { projectServices } from "@/services/API/project"
import { courseServices } from "@/services/API/course"
import { Profile, ExtendedApplicant } from "@/types/profile"
import { Project } from "@/types/project"
import { ResourcesControls } from "./resources-controls"
import { ApplicantsTable } from "./resources-applicants-table"
import { filterApplicants } from "@/utils/applicants-utils"

export const ResourcesPage = () => {
  const [profileData, setProfileData] = useState<Profile[]>([])
  const [applications, setApplications] = useState<any[]>([])
  const [projects, setProjects] = useState<Project[]>([])
  const [courses, setCourses] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [viewMode, setViewMode] = useState<"course" | "year">("course")
  const [searchTerm, setSearchTerm] = useState<string>("")
  const [selectedFilters, setSelectedFilters] = useState<string[]>([])

  useEffect(() => {
    const fetchData = async () => {
      try {
        const profilesData = await userServices.getProfiles()
        setProfileData(profilesData)
        const appsData = await applicationServices.getApplications()
        setApplications(appsData)
        const projectData = await projectServices.getProjects()
        setProjects(projectData)
        const coursesData = await courseServices.getAllCourses()
        setCourses(coursesData)
      } catch (error) {
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const courseMap = useMemo(() => {
    const map: Record<string, string> = {}
    courses.forEach((course) => {
      map[course.id] = course.name
    })
    return map
  }, [courses])

  const mergedApplicants = useMemo(() => {
    return profileData.map((profile) => {
      const apps = applications
        .filter((app) => app.applicantId === profile.id)
        .sort((a, b) => a.priority - b.priority)
      return {
        ...profile,
        course:
          profile.coursesOnStudent && profile.coursesOnStudent.length > 0
            ? courseMap[profile.coursesOnStudent[0].course.id]
            : "Not on a course",
        primary: apps[0] ? "1" : "N/A",
        secondary: apps[1] ? "2" : "N/A",
        tertiary: apps[2] ? "3" : "N/A",
        project1: apps[0]?.projectId || "N/A",
        project2: apps[1]?.projectId || "N/A",
        project3: apps[2]?.projectId || "N/A",
        appliedAt: apps[0] ? new Date(apps[0].appliedAt) : undefined,
      } as ExtendedApplicant
    })
  }, [profileData, applications, courseMap])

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
      const groups = filteredApplicants.reduce<
        Record<string, ExtendedApplicant[]>
      >((acc, applicant) => {
        const key = applicant.course || "Not on a course"
        if (!acc[key]) acc[key] = []
        acc[key].push(applicant)
        return acc
      }, {})
      return Object.entries(groups).map(([groupName, items]) => ({
        title: `${groupName} (Total ${items.length} Applicants)`,
        items,
      }))
    } else {
      const groups = filteredApplicants.reduce<
        Record<string, ExtendedApplicant[]>
      >((acc, applicant) => {
        const key = applicant.appliedAt
          ? String(applicant.appliedAt.getFullYear())
          : "No Year"
        if (!acc[key]) acc[key] = []
        acc[key].push(applicant)
        return acc
      }, {})
      return Object.entries(groups).map(([groupName, items]) => ({
        title: `Year ${groupName} (Total ${items.length} Applicants)`,
        items,
      }))
    }
  }, [filteredApplicants, viewMode])

  const filterOptions = useMemo(() => {
    if (viewMode === "course") {
      return Array.from(
        new Set(
          mergedApplicants
            .map((p) => p.course)
            .filter((x): x is string => Boolean(x))
        )
      )
    } else {
      return Array.from(
        new Set(
          mergedApplicants
            .map((p) => (p.appliedAt ? String(p.appliedAt.getFullYear()) : ""))
            .filter((x): x is string => Boolean(x))
        )
      )
    }
  }, [mergedApplicants, viewMode])

  if (loading) {
    return (
      <AdminPanelContainer>
        <AdminLayout>
          <Flex p="20px" justifyContent="center">
            <Spinner size="xl" />
          </Flex>
        </AdminLayout>
      </AdminPanelContainer>
    )
  }

  const headers = [
    { title: "No", width: "40px" },
    { title: "Name" },
    { title: "Primary" },
    { title: "Secondary" },
    { title: "Tertiary" },
    { title: "Project 1" },
    { title: "Project 2" },
    { title: "Project 3" },
    { title: "Notes" },
  ]

  return (
    <AdminPanelContainer>
      <AdminLayout>
        <Box p="20px">
          <Heading mb="20px">
            Resources - {viewMode === "course" ? "Course-wise" : "Year-wise"}{" "}
            View
          </Heading>
          <ResourcesControls
            viewMode={viewMode}
            setViewMode={setViewMode}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            selectedFilters={selectedFilters}
            setSelectedFilters={setSelectedFilters}
            filterOptions={filterOptions}
          />
          {groupedApplicants.map((group, idx) => (
            <ApplicantsTable
              key={idx}
              title={group.title}
              items={group.items}
              headers={headers}
            />
          ))}
        </Box>
      </AdminLayout>
    </AdminPanelContainer>
  )
}

export default ResourcesPage
