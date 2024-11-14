import { Flex, Box } from "@chakra-ui/react"
import { AdminPanelContainer } from "./components/adminpanel-container"
import { ProjectStatbox } from "./components/dashboard/project-box"
import { DashboardHeader } from "./components/dashboardheader"
import { StaffStats } from "./components/dashboard/staff-box"
import { StudentStatistic } from "./components/dashboard/student-statistic"
import { StudentAvailability } from "./components/dashboard/available-box"
import { RecentActivity } from "./components/dashboard/recent-activity"
import { AdminLayout } from "../../Layouts/admin"
/* WORKING DO NOT TOUCH PLZ*/

/* DashboardContainer needs to be outermost component to render right */

export const AdminDashboard = () => {
  return (
    <AdminPanelContainer>
      <AdminLayout>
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
          <Box position="absolute" top="74px" right="0">
            <RecentActivity />
          </Box>
        </Box>
      </AdminLayout>
    </AdminPanelContainer>
  )
}
