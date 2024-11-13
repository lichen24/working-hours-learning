import { Flex } from "@chakra-ui/react"
import { AdminPanel } from "../pages/admin/components/AdminPanel"
import { SearchBar } from "../pages/admin/components/searchbar"
import { DashboardHeader } from "../pages/admin/components/dashboardheader"

export const AdminLayout = () => {
  return (
    <Flex minH="100vh" bg="#FFFFFF">
      <AdminPanel />
      <SearchBar />
      <DashboardHeader title="Overview" />
    </Flex>
  )
}
