import { StudentProfileModal } from "@/pages/admin/components/student-profile/student-profile-modal.tsx"
import { statisticsAPI } from "@/services/API/statistics"
import type {
  ResourcePageData,
  StudentData,
} from "@/types/resource-page/response"
import { Box } from "@chakra-ui/react"
import { keepPreviousData, useQuery } from "@tanstack/react-query"
import { useNavigate, useSearch } from "@tanstack/react-router"
import { useCallback, useEffect, useMemo, useState } from "react"
import { ResourcesControls } from "./resources-controls"
import { ResourcesTable } from "./resources-table"

export const ResourcesTableContent = () => {
  const navigate = useNavigate()
  const search = useSearch({ from: "/admin/resources" })
  const { viewMode = "course", filters = [] } = search

  const [categories, setCategories] = useState<string[]>([])

  // The student data that is displayed in the student profile modal
  const [studentData, setStudentData] = useState<StudentData>()
  const [openProfileModal, setOpenProfileModal] = useState(false)

  // Opens the student profile modal with the clicked student's data
  const viewProfile = (student: StudentData) => {
    setOpenProfileModal(true)
    setStudentData(student)
  }

  const closeProfile = () => setOpenProfileModal(false)

  const {
    data: resourcesData,
    isError,
    isLoading,
  } = useQuery<ResourcePageData>({
    queryKey: ["resourcePage"],
    queryFn: () => statisticsAPI.getResourcePageData(),
    placeholderData: keepPreviousData,
  })

  const resourcePageData = useMemo(() => {
    return (
      resourcesData ?? {
        courseWise: { data: [], courses: [] },
        yearWise: { data: [], enrollmentYears: [] },
      }
    )
  }, [resourcesData])

  const handleViewModeChange = useCallback(
    (mode: "course" | "year") => {
      navigate({ to: ".", search: { viewMode: mode, filters: [] } })
    },
    [navigate]
  )

  const handleFiltersChange = useCallback(
    (newFilters: string[]) => {
      navigate({ to: ".", search: { ...search, filters: newFilters } })
    },
    [navigate, search]
  )

  useEffect(() => {
    const changeFilters = () => {
      if (viewMode === "course") {
        setCategories(resourcePageData.courseWise.courses)
      } else {
        setCategories(resourcePageData.yearWise.enrollmentYears)
      }
    }
    changeFilters()
  }, [viewMode, resourcePageData])

  // Early return for loading state
  if (isLoading) {
    return (
      <Box border="1px" pt="2px" borderColor="#EBEDF0" p="4">
        Loading resources...
      </Box>
    )
  }

  // Early return for error state (backend down)
  if (isError || !resourcesData) {
    return (
      <Box border="1px" pt="2px" borderColor="#EBEDF0" p="4">
        Unable to load resources data.
      </Box>
    )
  }

  return (
    <Box border="1px" pt="2px" borderColor="#EBEDF0">
      <ResourcesControls
        viewMode={viewMode}
        setViewMode={handleViewModeChange}
        selectedFilters={filters}
        setSelectedFilters={handleFiltersChange}
        categories={{ categories }}
      />
      <ResourcesTable
        data={
          viewMode === "course"
            ? resourcePageData.courseWise.data
            : resourcePageData.yearWise.data
        }
        viewMode={viewMode}
        selectedCategories={filters}
        viewProfile={viewProfile}
      />
      {openProfileModal && studentData && (
        <StudentProfileModal
          closeModal={closeProfile}
          studentData={studentData}
        />
      )}
    </Box>
  )
}
