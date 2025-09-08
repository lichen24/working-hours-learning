import { Breadcrumbs } from "@/components/breadcrumbs"
import { AdminLayout } from "@/layouts/admin"
import { Route } from "@/routes/admin/students/$studentId"
import {
  Flex,
  Heading,
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
} from "@chakra-ui/react"
import { useState } from "react"
import { Applications } from "./components/applications"
import { Biography } from "./components/biography"
import { CurrentProjects } from "./components/current-projects"
import { ProjectHistory } from "./components/project-history"
import { StudyInfo } from "./components/study-info"

export const StudentProfile = () => {
  // full student profile: bio, skills, interested in roles, projects, applications

  const { user } = Route.useLoaderData()
  const [selectedTab, setSelectedTab] = useState(0)

  const studentName = user.firstName + " " + user.lastName
  return (
    <AdminLayout>
      <Breadcrumbs previousSegment="Students" currentSegment={studentName} />
      <Flex direction={"column"} mt={"20px"} gap={5}>
        <Flex>
          <Heading size={"lg"}>{studentName}</Heading>
        </Flex>

        <StudyInfo />

        {/* Tabs */}
        <Flex
          w={{ sm: "90%", md: "85%" }}
          position={"relative"}
          // top={{ sm: "-50px", md: "-75px" }}
          // mt={"20px"}
        >
          <Tabs
            index={selectedTab}
            onChange={(index) => setSelectedTab(index)}
            isLazy
            w={"full"}
          >
            <TabList>
              <Tab
                _selected={{
                  color: "firma.main",
                  borderBottom: "2px solid",
                }}
              >
                Biography
              </Tab>

              <Tab
                _selected={{
                  color: "firma.main",
                  borderBottom: "2px solid",
                }}
              >
                Project History
              </Tab>

              <Tab
                _selected={{
                  color: "firma.main",
                  borderBottom: "2px solid",
                }}
              >
                Applications
              </Tab>

              <Tab
                _selected={{
                  color: "firma.main",
                  borderBottom: "2px solid",
                }}
              >
                Current Projects
              </Tab>
            </TabList>

            <TabPanels>
              <TabPanel>
                <Biography />
              </TabPanel>

              <TabPanel>
                <ProjectHistory />
              </TabPanel>

              <TabPanel>
                <Applications />
              </TabPanel>

              <TabPanel>
                <CurrentProjects />
              </TabPanel>
            </TabPanels>
          </Tabs>
        </Flex>
      </Flex>
    </AdminLayout>
  )
}
