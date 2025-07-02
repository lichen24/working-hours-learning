import { Box, Flex } from "@chakra-ui/react"
import { AdminLayout } from "../../layouts/admin"
import { StudentAvailability } from "./components/dashboard/available-box"
import { ProjectStatbox } from "./components/dashboard/project-box"
import { StaffStats } from "./components/dashboard/staff-box"
import { StudentStatistic } from "./components/dashboard/student-statistic"
import { DashboardHeader } from "./components/dashboardheader"

export const AdminDashboard = () => {
  return (
    <AdminLayout>
      <Box position="relative">
        {" "}
        <Flex direction="column" mt="10px">
          <DashboardHeader title="Overview" />

          <Flex
            mt="24px"
            direction={{ base: "column", lg: "row" }}
            wrap="wrap"
            gap="16px"
          >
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
      </Box>
    </AdminLayout>
  )
}
