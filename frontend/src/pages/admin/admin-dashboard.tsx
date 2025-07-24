import { statisticsAPI } from "@/services/API/statistics"
import {
  DashboardAvailability,
  DashboardProjectCount,
  DashboardStaff,
} from "@/types/statistics/response"
import { displayErrorToast } from "@/utils/toast-manager"
import { Box, Flex } from "@chakra-ui/react"
import { useEffect, useState } from "react"
import { AdminLayout } from "../../layouts/admin"
import { AdminHeader } from "./components/admin-header"
import { StudentAvailability } from "./components/dashboard/available-box"
import { ProjectStatbox } from "./components/dashboard/project-box"
import { StaffStats } from "./components/dashboard/staff-box"
import { StudentStatistic } from "./components/dashboard/student-statistic"

interface DashboardData {
  availability: DashboardAvailability
  staff: DashboardStaff
  projects: DashboardProjectCount
}

export const AdminDashboard = () => {
  const [dashboardData, setDashboardData] = useState<DashboardData>({
    availability: {
      available: 0,
      unavailable: 0,
    },
    staff: {
      openApplicationCount: 0,
      vacancies: 0,
      intern: 0,
    },
    projects: {
      COMPLETED: 0,
      ONGOING: 0,
      UPCOMING: 0,
      total: 0,
    },
  })

  useEffect(() => {
    const loadData = async () => {
      try {
        const response = await statisticsAPI.getDashboardData()

        setDashboardData(response)
      } catch (error) {
        displayErrorToast(error, null, {
          title: "Something went wrong",
          description:
            "Failed to load dashboard data, please refresh the page to try again",
        })
      }
    }
    loadData()
  }, [])
  return (
    <AdminLayout>
      <Box position="relative">
        {" "}
        <Flex direction="column" mt="10px">
          <AdminHeader title="Overview" />

          <Flex
            mt="24px"
            direction={{ base: "column", lg: "row" }}
            wrap="wrap"
            gap="16px"
          >
            <ProjectStatbox stats={dashboardData.projects} />
            <Box ml="24px">
              <StudentAvailability availability={dashboardData.availability} />
            </Box>
          </Flex>

          <Flex mt="24px">
            <Flex direction="column" gap="24px">
              <StaffStats staff={dashboardData.staff} />
              <StudentStatistic />
            </Flex>
          </Flex>
        </Flex>
      </Box>
    </AdminLayout>
  )
}
