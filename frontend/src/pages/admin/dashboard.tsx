import { Flex } from "@chakra-ui/react"
import { AdminPanel } from "./components/AdminPanel"
import { SearchBar } from "./components/searchbar"
import { DashboardHeader } from "./components/dashboardheader"
import { ProjectStatbox } from "./components/projectstats"
import { StaffStats } from "./components/staffstatbox"
import { StudentAvailability } from "./components/projectAvailability"

export const Dashboard = () => {
  return (
    <Flex minH="100vh" bg="#FFFFFF">
      <AdminPanel />
      <SearchBar />
      <DashboardHeader title="Overview" />
      <ProjectStatbox />
      <StaffStats />
      <StudentAvailability />
    </Flex>
  )
}
