import { statisticsAPI } from "@/services/API/statistics"
import { ResourcePageData } from "@/types/resource-page/response"
import { displayErrorToast } from "@/utils/toast-manager"
import { Box } from "@chakra-ui/react"
import { useEffect, useState } from "react"
import { ResourcesControls } from "./resources-controls"
import { ResourcesTable } from "./resources-table"

export const ResourcesTableContent = () => {
  const [resourcePageData, setResourcePageData] = useState<ResourcePageData>({
    courseWise: {
      data: [],
      courses: [],
    },
    yearWise: {
      data: [],
      enrollmentYears: [],
    },
  })
  const [viewMode, setViewMode] = useState<"course" | "year">("course")
  const [selectedFilters, setSelectedFilters] = useState<string[]>([])
  const [categories, setCategories] = useState<string[]>([])

  useEffect(() => {
    const loadData = async () => {
      try {
        const response = await statisticsAPI.getResourcePageData()
        setResourcePageData(response)
        setCategories(response.courseWise.courses)
      } catch (error) {
        displayErrorToast(error, null, {
          title: "Something went wrong",
          description:
            "Failed to load resource page data, please refresh the page to try again",
        })
      }
    }
    loadData()
  }, [])

  useEffect(() => {
    const changeFilters = () => {
      if (viewMode === "course") {
        setCategories(resourcePageData.courseWise.courses)
        setSelectedFilters([])
      } else {
        setCategories(resourcePageData.yearWise.enrollmentYears)
        setSelectedFilters([])
      }
    }
    changeFilters()
  }, [viewMode])

  return (
    <Box border="1px" pt="2px" borderColor="#EBEDF0">
      <ResourcesControls
        viewMode={viewMode}
        setViewMode={setViewMode}
        selectedFilters={selectedFilters}
        setSelectedFilters={setSelectedFilters}
        categories={{ categories }}
      />
      {viewMode === "course" ? (
        <ResourcesTable
          data={resourcePageData.courseWise.data}
          viewMode={viewMode}
          selectedCategories={selectedFilters}
        />
      ) : (
        <ResourcesTable
          data={resourcePageData.yearWise.data}
          viewMode={viewMode}
          selectedCategories={selectedFilters}
        />
      )}
    </Box>
  )
}
