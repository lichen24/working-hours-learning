import { Flex, Heading, Spinner } from "@chakra-ui/react"
import { AdminPanelContainer } from "@/pages/admin/components/adminpanel-container"
import { AdminLayout } from "@/Layouts/admin"
import { ResourcesControls } from "./components/resources-controls"
import { ResourcesTable } from "./components/resources-table"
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
          <Flex justifyContent="center" alignItems="center" height="100vh">
            <Spinner size="xl" />
          </Flex>
        </AdminLayout>
      </AdminPanelContainer>
    )
  }

  return (
    <AdminPanelContainer>
      <AdminLayout>
        <Flex direction="column" maxW="1540px" mx="auto">
          <Heading p="7">Resources</Heading>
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
        </Flex>
      </AdminLayout>
    </AdminPanelContainer>
  )
}