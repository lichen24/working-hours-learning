import { Box, Flex, Spinner, Heading } from "@chakra-ui/react"
import { AdminPanelContainer } from "@/pages/admin/components/adminpanel-container"
import { AdminLayout } from "@/Layouts/admin"
import { ResourcesControls } from "./components/filters"
import { Grid } from "./components/grid"
import { useResources } from "@/hooks/use-resources"

export const Resources = () => {
  const {
    loading,
    viewMode,
    setViewMode,
    searchTerm,
    setSearchTerm,
    selectedFilters,
    setSelectedFilters,
    filterOptions,
    groupedApplicants,
  } = useResources()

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

  const headers =
    viewMode === "year"
      ? [
          { title: "No", width: "40px" },
          { title: "Name" },
          { title: "Primary" },
          { title: "Secondary" },
          { title: "Tertiary" },
          { title: "Course" },
          { title: "Project 1" },
          { title: "Project 2" },
          { title: "Project 3" },
          { title: "Notes" },
        ]
      : [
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
        <Box p="20px" w="100%">
          <Flex direction="column" maxW="1540px" mx="auto">
            <Heading p="7" mb="20px">
              Resources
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
            <Grid
              groupedApplicants={groupedApplicants}
              headers={headers}
              viewMode={viewMode}
            />
          </Flex>
        </Box>
      </AdminLayout>
    </AdminPanelContainer>
  )
}

export default Resources
