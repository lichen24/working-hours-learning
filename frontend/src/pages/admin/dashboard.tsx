import { Flex } from "@chakra-ui/react"
import { AdminPanel } from "./components/adminpanel"
import { SearchBar } from "./components/searchbar"
import { DashboardHeader } from "./components/dashboardheader"
import { ProjectStatbox } from "./components/projectstats"
import { StaffStats } from "./components/staffstatbox"

export const Dashboard = () => {
  return (
    <Flex minH="100vh" bg="#FFFFFF">
      <AdminPanel />
      <SearchBar />
      <DashboardHeader title="Overview" />
      <ProjectStatbox />
      <StaffStats />
    </Flex>
  )
}
