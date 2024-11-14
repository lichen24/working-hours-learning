import { Flex, Box } from "@chakra-ui/react"
import { AdminWrapper } from "./components/adminwrapper"
import { ProjectStatbox } from "./components/dashboard/projectstats"
import { DashboardHeader } from "./components/dashboardheader"
import { StaffStats } from "./components/dashboard/staffstatbox"
import { StudentStatistic } from "./components/dashboard/studentStatistic"
import { StudentAvailability } from "./components/dashboard/projectAvailability"
import { RecentActivity } from "./components/dashboard/recentActivity"
/* WORKING DO NOT TOUCH PLZ*/
export const AdminDashboard = () => {
  return (
    <AdminWrapper>
      <Box position="relative">
        {" "}
        <Flex direction="column" mt="10px">
          <DashboardHeader title="Overview" />

          <Flex mt="24px">
            <ProjectStatbox />
            <Box ml="24px">
              <StudentAvailability />
            </Box>
          </Flex>

          <Flex mt="24px">
            <Flex direction="column" gap="24px">
              <StaffStats />
              <StudentStatistic />
            </Flex>
          </Flex>
        </Flex>
        <Box position="absolute" top="82px" right="0">
          <RecentActivity />
        </Box>
      </Box>
    </AdminWrapper>
  )
}
