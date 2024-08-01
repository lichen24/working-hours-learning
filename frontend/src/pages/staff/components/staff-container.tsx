import {
  Flex,
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  Text,
} from "@chakra-ui/react"
import { Staff } from "../../../types/staff"
import { StaffCard } from "./staff-card"

interface Props {
  staff: Staff
  nameSearchValue: string
}

export const StaffContainer = ({ staff, nameSearchValue }: Props) => {
  if (!staff) {
    return <Text>No staff found</Text>
  }

  return (
    <Flex border={"1px"} borderColor={"#CCCCCC"} boxShadow={"sm"}>
      <Tabs w={"100%"}>
        <TabList lineHeight={"40px"}>
          <Tab>The FIRMA Teachers</Tab>
          <Tab>Project Managers</Tab>
          <Tab>Developers</Tab>
          <Tab>Designers</Tab>
          <Tab>Mentors</Tab>
          <Tab>QA</Tab>
          <Tab>Some</Tab>
        </TabList>

        <TabPanels>
          <TabPanel>
            {staff.TEACHER.length === 0 ? (
              <Text>No teachers found</Text>
            ) : (
              staff.TEACHER.map((profile) => (
                <StaffCard key={profile.id + "teacher"} profile={profile} />
              ))
            )}
          </TabPanel>

          <TabPanel>
            {staff.PM.length === 0 ? (
              <Text>No project managers found</Text>
            ) : (
              staff.PM.map((profile) => (
                <StaffCard key={profile.id + "pm"} profile={profile} />
              ))
            )}
          </TabPanel>

          <TabPanel>
            {staff.DEVELOPER.length === 0 ? (
              <Text>No developers found</Text>
            ) : (
              staff.DEVELOPER.map((profile) => (
                <StaffCard key={profile.id + "dev"} profile={profile} />
              ))
            )}
          </TabPanel>

          <TabPanel>
            {staff.DESIGNER.length === 0 ? (
              <Text>No designers found</Text>
            ) : (
              staff.DESIGNER.map((profile) => (
                <StaffCard key={profile.id + "designer"} profile={profile} />
              ))
            )}
          </TabPanel>

          <TabPanel>
            {staff.MENTOR.length === 0 ? (
              <Text>No mentors found</Text>
            ) : (
              staff.MENTOR.map((profile) => (
                <StaffCard key={profile.id + "mentor"} profile={profile} />
              ))
            )}
          </TabPanel>

          <TabPanel>
            {staff.QA.length === 0 ? (
              <Text>No QA found</Text>
            ) : (
              staff.QA.map((profile) => (
                <StaffCard key={profile.id + "qa"} profile={profile} />
              ))
            )}
          </TabPanel>

          <TabPanel>
            {staff.SOME.length === 0 ? (
              <Text>No some found</Text>
            ) : (
              staff.SOME.map((profile) => (
                <StaffCard key={profile.id + "some"} profile={profile} />
              ))
            )}
          </TabPanel>
        </TabPanels>
      </Tabs>
    </Flex>
  )
}
