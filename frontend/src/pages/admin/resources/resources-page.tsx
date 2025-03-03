import { useEffect, useState, useMemo } from "react"
import { Box, Flex, Spinner, Heading } from "@chakra-ui/react"
import { AdminPanelContainer } from "@/pages/admin/components/adminpanel-container"
import { AdminLayout } from "@/Layouts/admin"
import { userServices } from "@/services/API/user"
import { applicationServices } from "@/services/API/application"
import { projectServices } from "@/services/API/project"
import { Profile, ExtendedApplicant } from "@/types/profile"
import { Project } from "@/types/project"
import { ResourcesControls } from "./resources-controls"
import { ApplicantsTable } from "./resources-group-table"

export const ResourcesPage = () => {
  const [profileData, setProfileData] = useState<Profile[]>([])
  const [applications, setApplications] = useState<any[]>([])
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)

  const [viewMode, setViewMode] = useState<"course" | "year">("year")
  const [searchTerm, setSearchTerm] = useState<string>("")
  const [selectedFilters, setSelectedFilters] = useState<string[]>([])

  useEffect(() => {
    const fetchData = async () => {
      try {
        const profiles = await userServices.getProfiles()
        console.log("Profiles:", profiles)
        setProfileData(profiles)

        const apps = await applicationServices.getApplications()
        console.log("Applications:", apps)
        setApplications(apps)

        const projectData = await projectServices.getProjects()
        console.log("Projects:", projectData)
        setProjects(projectData)
      } catch (error) {
        console.error("Failed to fetch resources:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const mergedApplicants = useMemo(() => {
    return profileData.map((profile) => {
      const apps = applications
        .filter((app) => app.applicantId === profile.id)
        .sort((a, b) => a.priority - b.priority)
      return {
        ...profile,
        primary: apps[0]?.courseName || "N/A",
        secondary: apps[1]?.courseName || "N/A",
        tertiary: apps[2]?.courseName || "N/A",
        project1: "Project A",
        project2: "Project B",
        project3: "Project C",
        appliedAt: apps[0] ? new Date(apps[0].appliedAt) : undefined,
      } as ExtendedApplicant
    })
  }, [profileData, applications])

  const filteredApplicants = useMemo(() => {
    return mergedApplicants.filter((applicant) => {
      const fullName =
        `${applicant.firstName} ${applicant.lastName}`.toLowerCase()
      if (searchTerm && !fullName.includes(searchTerm.toLowerCase()))
        return false

      if (selectedFilters.length > 0) {
        if (viewMode === "course") {
          return (
            applicant.primary && selectedFilters.includes(applicant.primary)
          )
        } else {
          const year = applicant.appliedAt
            ? applicant.appliedAt.getFullYear()
            : undefined
          return year ? selectedFilters.includes(String(year)) : false
        }
      }
      return true
    })
  }, [mergedApplicants, searchTerm, selectedFilters, viewMode])

  const groupedApplicants = useMemo(() => {
    if (viewMode === "course") {
      const groups = filteredApplicants.reduce<
        Record<string, ExtendedApplicant[]>
      >((acc, applicant) => {
        const key = applicant.primary || "No Course"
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
            .map((p) => p.primary)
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

  console.log("Filter options:", filterOptions)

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
          <Heading mb="20px">Resources</Heading>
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
          {/* Optionally, add a Projects Overview section here */}
        </Box>
      </AdminLayout>
    </AdminPanelContainer>
  )
}
